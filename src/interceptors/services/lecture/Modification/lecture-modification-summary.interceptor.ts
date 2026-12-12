import { LectureModificationSummaryReadModel } from '@/models/services/lecture/modification/lecture-modification-summary-read-model';
import { ModelInterceptorContract } from 'cast-response';

export class LectureModificationSummaryInterceptor
  implements ModelInterceptorContract<LectureModificationSummaryReadModel>
{
  /**
   * Called when sending data to the API.
   * You can strip out properties that should not be persisted.
   */
  send(
    model: Partial<LectureModificationSummaryReadModel>
  ): Partial<LectureModificationSummaryReadModel> {
    // Example: Remove computed field or local-only data
    delete (model as any)['totalAttendees'];

    if (model.lectureDate) {
      model.lectureDate = new Date(model.lectureDate as any).toISOString() as any;
    }
    return model;
  }

  /**
   * Called when receiving data from the API.
   * You can transform or compute additional properties here.
   */
  receive(model: LectureModificationSummaryReadModel): LectureModificationSummaryReadModel {
    model.totalAttendees =
      model?.totalAttendees ??
      (model.baseRequest?.localAttendeesNumber ?? 0) +
        (model.baseRequest?.internationalAttendeesNumber ?? 0);

    return model;
  }
}
