import { Invoice } from '@/models/payment/invoice';
import { WorkshopDetailsReadModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { formatDateToISO } from '@/utils/general-helper';
import { ModelInterceptorContract } from 'cast-response';

export class WorkshopDetailsInterceptor implements ModelInterceptorContract<WorkshopDetailsReadModel> {
  send(model: WorkshopDetailsReadModel) {
    return model;
  }

  receive = (model: WorkshopDetailsReadModel) => {
    return model;
  };
}
