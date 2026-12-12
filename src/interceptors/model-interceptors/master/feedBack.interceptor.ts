import { ModelInterceptorContract } from 'cast-response';
import { formatDateToISO } from '@/utils/general-helper';
import { FeedBack } from '@/models/master/FeedBack/feedBack';

export class  FeedBackInterceptor implements ModelInterceptorContract<FeedBack> {
  receive(model: FeedBack): FeedBack {

    return model;
  }
send(model: Partial<FeedBack>): Partial<FeedBack> {

    delete (model as any)['languageService'];
    return model;
  }
}
