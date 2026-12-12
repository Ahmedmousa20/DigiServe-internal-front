import { Conference } from '@/models/features/summit/conference/conference';
import { convertDate } from '@/utils/general-helper';
import { ModelInterceptorContract } from 'cast-response';

export class ConferenceInterceptor
  implements ModelInterceptorContract<Conference>
{
  receive(model: Conference): Conference {
    // Convert dates to Date objects
    model.issueDateHijri = convertDate(model.issueDateGregorian, 'g', 'h');
    model.dueDateHijri = convertDate(model.dueDateGregorian, 'g', 'h');

    return model;
  }

  send(model: Partial<Conference>): Partial<Conference> {
    delete model.$$__service_name__$$;
    return model;
  }
}

// export const { send, receive } = new CommercialInterceptor();
