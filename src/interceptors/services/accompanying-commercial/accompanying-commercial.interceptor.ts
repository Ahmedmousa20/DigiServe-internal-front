import { Commercial } from '@/models/features/exhibition/commercial/commercial';
import { AccompanyingCommercial } from '@/models/features/summit/accompanying-commercial/accompanying-commercial';
import { convertDate } from '@/utils/general-helper';
import { ModelInterceptorContract } from 'cast-response';

export class AccompanyingCommercialInterceptor
  implements ModelInterceptorContract<AccompanyingCommercial>
{
  receive(model: AccompanyingCommercial): AccompanyingCommercial {
    // Convert dates to Date objects
    model.issueDateHijri = convertDate(model.issueDateGregorian, 'g', 'h');
    model.dueDateHijri = convertDate(model.dueDateGregorian, 'g', 'h');

    return model;
  }

  send(model: Partial<AccompanyingCommercial>): Partial<AccompanyingCommercial> {
    delete model.$$__service_name__$$;
    return model;
  }
}

// export const { send, receive } = new CommercialInterceptor();
