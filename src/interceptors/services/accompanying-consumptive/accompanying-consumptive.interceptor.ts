
import { AccompanyingConsumptive } from '@/models/features/summit/accompanying-consumptive/accompanying-consumptive';
import { convertDate } from '@/utils/general-helper';
import { ModelInterceptorContract } from 'cast-response';

export class AccompanyingConsumptiveInterceptor
  implements ModelInterceptorContract<AccompanyingConsumptive>
{
  receive(model: AccompanyingConsumptive): AccompanyingConsumptive {
    // Convert dates to Date objects
    model.issueDateHijri = convertDate(model.issueDateGregorian, 'g', 'h');
    model.dueDateHijri = convertDate(model.dueDateGregorian, 'g', 'h');

    return model;
  }

  send(model: Partial<AccompanyingConsumptive>): Partial<AccompanyingConsumptive> {
    delete model.$$__service_name__$$;
    return model;
  }
}

// export const { send, receive } = new ConsumptiveInterceptor();
