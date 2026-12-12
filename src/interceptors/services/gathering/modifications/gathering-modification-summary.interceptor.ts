import { GatheringModificationSummaryReadModel } from '@/models/services/gathering/modification/gathering-modification-summary-read-model';
import { WorkshopModificationSummaryReadModel } from '@/models/services/workshops/modification/readModels/workshop-modification-summary-read-model.ts';
import { ModelInterceptorContract } from 'cast-response';

export class GatheringModificationSummaryInterceptor
  implements ModelInterceptorContract<GatheringModificationSummaryReadModel>
{
  /**
   * Called when sending data to the API.
   * You can strip out properties that should not be persisted.
   */
  send(
    model: Partial<GatheringModificationSummaryReadModel>
  ): Partial<GatheringModificationSummaryReadModel> {
    // Example: Remove computed field or local-only data
    delete (model as any)['totalAttendees'];
    return model;
  }

  /**
   * Called when receiving data from the API.
   * You can transform or compute additional properties here.
   */
  receive(model: GatheringModificationSummaryReadModel): GatheringModificationSummaryReadModel {
    model.totalAttendees =
      model?.totalAttendees ??
      (model.baseRequest?.localAttendeesNumber ?? 0) +
        (model.baseRequest?.internationalAttendeesNumber ?? 0);

    return model;
  }
}
