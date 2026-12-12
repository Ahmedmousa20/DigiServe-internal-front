import { UpdateLectureModification } from '@/models/services/lecture/modification/update-lecture-modification-model';
import { ModelInterceptorContract } from 'cast-response';

export class UpdateLectureModificationInterceptor
  implements ModelInterceptorContract<UpdateLectureModification>
{
  send(model: Partial<UpdateLectureModification>): Partial<UpdateLectureModification> {
    return model;
  }

  receive(model: UpdateLectureModification): UpdateLectureModification   {
    return model;
  }
}
