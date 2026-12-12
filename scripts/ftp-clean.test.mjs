import assert from 'node:assert/strict';
import test from 'node:test';
import { cleanDirectory, validateTarget } from './ftp-clean.mjs';

test('rejects missing, root, traversal, and command-injection targets', () => {
  for (const value of [
    undefined,
    '',
    ' ',
    '/',
    '///',
    '.',
    '/./',
    '../site',
    '/site/../other',
    'site\\other',
    'site\r\nDELE file',
  ]) {
    assert.throws(() => validateTarget(value));
  }
  assert.equal(validateTarget('/staging/'), '/staging/');
  assert.equal(validateTarget('staging'), 'staging');
});

test('cleans old files while preserving nested configuration and its ancestors', async () => {
  const file = (name) => ({ name, isFile: true });
  const dir = (name) => ({ name, isDirectory: true });
  const tree = {
    '/staging': [
      file('index.html'),
      file('WEB.CONFIG'),
      dir('resources'),
      dir('assets'),
      dir('old'),
    ],
    '/staging/assets': [dir('resource'), file('web.config'), file('old.js')],
    '/staging/old': [file('old.css')],
  };
  let cwd = '/staging';
  const removed = [];
  const client = {
    list: async () => tree[cwd],
    cd: async (name) => {
      cwd += `/${name}`;
    },
    cdup: async () => {
      cwd = cwd.slice(0, cwd.lastIndexOf('/'));
    },
    remove: async (name) => {
      removed.push(`${cwd}/${name}`);
    },
    removeEmptyDir: async (name) => {
      removed.push(`${cwd}: RMD ${name}`);
    },
  };
  assert.equal(await cleanDirectory(client), true);
  assert.equal(cwd, '/staging');
  assert.deepEqual(removed, [
    '/staging/index.html',
    '/staging/assets/old.js',
    '/staging/old/old.css',
    '/staging: RMD old',
  ]);
});

test('refuses links and unsafe listing names without deleting them', async () => {
  for (const entry of [{ name: 'link' }, { name: '../outside', isFile: true }]) {
    await assert.rejects(cleanDirectory({ list: async () => [entry] }));
  }
});
