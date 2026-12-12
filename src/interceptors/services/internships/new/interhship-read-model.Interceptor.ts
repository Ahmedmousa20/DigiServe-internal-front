import { InternshipReadModel } from '@/models/services/internships/new/read-models/internship-read-model';
import { ModelInterceptorContract } from 'cast-response';

export class InternshipReadModelInterceptor implements ModelInterceptorContract<InternshipReadModel> {
  send(model: InternshipReadModel) {
    return model;
  }

  receive = (model: InternshipReadModel) => {
    return model;
  };
}
