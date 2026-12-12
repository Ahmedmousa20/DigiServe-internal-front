import { SubLookup } from '@/models/features/lookups/SubLookup/Sublookup';
import { ModelInterceptorContract } from 'cast-response';

export class SubLookupInterceptor implements ModelInterceptorContract<SubLookup> {
  send(model: Partial<SubLookup>): Partial<SubLookup> {
    delete (model as any)['languageService'];
    return model;
  }
  receive(model: SubLookup): SubLookup {
    return model;
  }
}
