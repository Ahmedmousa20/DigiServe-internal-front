import { Commercial } from '@/models/features/exhibition/commercial/commercial';
import { convertDate } from '@/utils/general-helper';
import { ModelInterceptorContract } from 'cast-response';

export class CommercialInterceptor implements ModelInterceptorContract<Commercial> {
  receive(model: Commercial): Commercial {
    // Convert dates to Date objects
    model.issueDateHijri = convertDate(model.issueDateGregorian, 'g', 'h');
    model.dueDateHijri = convertDate(model.dueDateGregorian, 'g', 'h');

    return model;
  }

  send(model: Partial<Commercial>): Partial<Commercial> {
    delete model.$$__service_name__$$;
    return model;
  }
}

// export const { send, receive } = new CommercialInterceptor();
