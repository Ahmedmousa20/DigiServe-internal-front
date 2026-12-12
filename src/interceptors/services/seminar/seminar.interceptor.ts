import { Commercial } from '@/models/features/exhibition/commercial/commercial';
import { Seminar } from '@/models/features/summit/seminar/seminar';
import { convertDate } from '@/utils/general-helper';
import { ModelInterceptorContract } from 'cast-response';

export class SeminarInterceptor
  implements ModelInterceptorContract<Seminar>
{
  receive(model: Seminar): Seminar {
    // Convert dates to Date objects
    model.issueDateHijri = convertDate(model.issueDateGregorian, 'g', 'h');
    model.dueDateHijri = convertDate(model.dueDateGregorian, 'g', 'h');

    return model;
  }

  send(model: Partial<Seminar>): Partial<Seminar> {
    delete model.$$__service_name__$$;
    return model;
  }
}

// export const { send, receive } = new CommercialInterceptor();
