import { Invoice } from '@/models/payment/invoice';
import { LectureDetailsReadModel } from '@/models/services/lecture/new/lectureReadModel';
import { ModelInterceptorContract } from 'cast-response';

export class LectureDetailsInterceptor  implements ModelInterceptorContract<LectureDetailsReadModel> {
  send(model: LectureDetailsReadModel) {
    return model;
  }

  receive = (model: LectureDetailsReadModel) => {
    return model;
  };
}
