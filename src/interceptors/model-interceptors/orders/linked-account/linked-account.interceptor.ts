import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { ModelInterceptorContract } from 'cast-response';

export class LinkedAccountInterceptor implements ModelInterceptorContract<LinkedAccount> {
  send(model: Partial<LinkedAccount>): Partial<LinkedAccount> {
    delete (model as any)['languageService'];
    delete model.requestNumber;
    delete model.entityType;
    delete model.status;
    delete model.creationDate;
    return model;
  }

  receive(model: LinkedAccount): LinkedAccount {
    return model;
  }
}
