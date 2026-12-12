import { LinkedAccountExternalUsers } from '@/models/features/orders/linked-account-external-users/linked-account-external-users';
import { ModelInterceptorContract } from 'cast-response';

export class LinkedAccountExternalUsersInterceptor
  implements ModelInterceptorContract<LinkedAccountExternalUsers>
{
  send(model: Partial<LinkedAccountExternalUsers>): Partial<LinkedAccountExternalUsers> {
    // Clean up properties not needed for backend submission (if any)
    delete (model as any)['languageService'];
    return model;
  }

  receive(model: LinkedAccountExternalUsers): LinkedAccountExternalUsers {
    // Optionally map or transform fields returned from backend before binding to model
    return model;
  }
}
