import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { ModelInterceptorContract } from 'cast-response';

export class LookupInterceptor implements ModelInterceptorContract<Lookup> {
  send(model: Partial<Lookup>): Partial<Lookup> {
    delete (model as any)['languageService'];
    return model;
  }
  receive(model: Lookup): Lookup {
    return model;
  }
}
