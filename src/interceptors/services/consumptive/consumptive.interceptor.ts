import { Consumptive } from '@/models/features/exhibition/consumptive/consumptive';
import { convertDate } from '@/utils/general-helper';
import { ModelInterceptorContract } from 'cast-response';

export class ConsumptiveInterceptor implements ModelInterceptorContract<Consumptive> {
  receive(model: Consumptive): Consumptive {
    // Convert dates to Date objects
    model.issueDateHijri = convertDate(model.issueDateGregorian, 'g', 'h');
    model.dueDateHijri = convertDate(model.dueDateGregorian, 'g', 'h');

    return model;
  }

  send(model: Partial<Consumptive>): Partial<Consumptive> {
    delete model.$$__service_name__$$;
    return model;
  }
}

// export const { send, receive } = new ConsumptiveInterceptor();
