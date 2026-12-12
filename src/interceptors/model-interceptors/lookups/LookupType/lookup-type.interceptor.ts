import { LookupType } from '@/models/features/lookups/Lookup-type/lookup-type';
import { ModelInterceptorContract } from 'cast-response';

export class LookupTypeInterceptor implements ModelInterceptorContract<LookupType> {
  send(model: Partial<LookupType>): Partial<LookupType> {
    delete (model as any)['languageService'];
    return model;
  }

  receive(model: LookupType): LookupType {
    return model;
  }
}
