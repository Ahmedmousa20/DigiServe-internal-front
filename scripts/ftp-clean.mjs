import path from 'node:path';
import { pathToFileURL } from 'node:url';

export function validateTarget(target) {
  const value = target?.trim();
  if (
    !value ||
    value.includes('\\') ||
    /[\r\n\0]/.test(value) ||
    value.split('/').includes('..') ||
    !value.split('/').some((part) => part && part !== '.')
  ) {
    throw new Error('FTP_TARGET_DIR must name a non-root FTP directory without traversal.');
  }
  return value;
}

// Never remove whole directory trees: nested configuration must also survive.
// Return whether the directory still contains preserved entries.
export async function cleanDirectory(client) {
  let preserved = false;
  for (const entry of await client.list()) {
    if (
      !entry.name ||
      entry.name === '.' ||
      entry.name === '..' ||
      /[/\\\r\n\0]/.test(entry.name)
    ) {
      throw new Error('FTP listing contains an unsafe entry name.');
    }
    const name = entry.name.toLowerCase();
    if (name === 'web.config' || name === 'resource' || name === 'resources') {
      preserved = true;
      continue;
    }
    if (entry.isDirectory) {
      await client.cd(entry.name);
      const hasPreservedEntries = await cleanDirectory(client);
      await client.cdup();
      if (hasPreservedEntries) {
        preserved = true;
      } else {
        await client.removeEmptyDir(entry.name);
      }
    } else if (entry.isFile) {
      await client.remove(entry.name);
    } else {
      // Do not follow links or delete entries with an unknown type.
      throw new Error('FTP listing contains an unsupported entry type.');
    }
  }
  return preserved;
}

async function main() {
  for (const key of ['FTP_HOST', 'FTP_USERNAME', 'FTP_PASSWORD', 'FTP_TARGET_DIR']) {
    if (!process.env[key]?.trim()) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }
  const target = validateTarget(process.env.FTP_TARGET_DIR);
  const { Client } = await import('basic-ftp');
  const client = new Client();
  try {
    await client.access({
      host: process.env.FTP_HOST,
      user: process.env.FTP_USERNAME,
      password: process.env.FTP_PASSWORD,
      port: 21,
      secure: false,
    });
    // Require an existing target; a typo must fail before any deletion.
    await client.cd(target);
    if (!validateTarget(await client.pwd()).startsWith('/')) {
      throw new Error('FTP server must report an absolute target directory.');
    }
    await cleanDirectory(client);
    console.log('Staging FTP cleanup complete; server-managed configuration preserved.');
  } finally {
    client.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
