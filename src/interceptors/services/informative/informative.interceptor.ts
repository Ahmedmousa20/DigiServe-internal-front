import { Informative } from '@/models/features/exhibition/informative/informative';
import { convertDate } from '@/utils/general-helper';
import { ModelInterceptorContract } from 'cast-response';

export class InformativeInterceptor implements ModelInterceptorContract<Informative> {
  receive(model: Informative): Informative {
    // Convert dates to Date objects
    model.issueDateHijri = convertDate(model.issueDateGregorian, 'g', 'h');
    model.dueDateHijri = convertDate(model.dueDateGregorian, 'g', 'h');

    return model;
  }

  send(model: Partial<Informative>): Partial<Informative> {
    // Remove client-only or computed fields
    delete model.issueDateHijri;
    delete model.dueDateHijri;
    return model;
  }
}

export const { send, receive } = new InformativeInterceptor();
