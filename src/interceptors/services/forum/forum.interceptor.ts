import { Forum } from '@/models/features/summit/forum/forum';
import { convertDate } from '@/utils/general-helper';
import { ModelInterceptorContract } from 'cast-response';

export class ForumInterceptor
  implements ModelInterceptorContract<Forum> {
  receive(model: Forum): Forum {
    // Convert dates to Date objects
    model.issueDateHijri = convertDate(model.issueDateGregorian, 'g', 'h');
    model.dueDateHijri = convertDate(model.dueDateGregorian, 'g', 'h');

    return model;
  }

  send(model: Partial<Forum>): Partial<Forum> {
    delete model.$$__service_name__$$;
    return model;
  }
}

// export const { send, receive } = new CommercialInterceptor();
