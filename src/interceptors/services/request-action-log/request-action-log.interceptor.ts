import { formatDateToISO } from '@/utils/general-helper';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { ModelInterceptorContract } from 'cast-response';

export class RequestActionLogInterceptor implements ModelInterceptorContract<RequestActionLog> {
  send(model: Partial<RequestActionLog>): Partial<RequestActionLog> {
     
    delete (model as any)['languageService'];
    return model;
  }

  receive(model: RequestActionLog): RequestActionLog {

    return model;
  }
}
