import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { ModelInterceptorContract } from 'cast-response';
export class ApplicationInboxInterceptor
  implements ModelInterceptorContract<ApplicationInboxRequest>
{
  receive(model: ApplicationInboxRequest): ApplicationInboxRequest {
    return model;
  }
  send(model: Partial<ApplicationInboxRequest>): Partial<ApplicationInboxRequest> {
    delete (model as any)['languageService'];
    return model;
  }
}
