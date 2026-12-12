import { updateInternalEmployee } from '@/models/services/workshops/new/updateInternalEmployee';

import { ModelInterceptorContract } from 'cast-response';

export class updateInternalEmployeeInterceptor  implements ModelInterceptorContract<updateInternalEmployee> {
  send(model: updateInternalEmployee) {
    return model;
  }

  receive = (model: updateInternalEmployee) => {
    return model;
  };
}
