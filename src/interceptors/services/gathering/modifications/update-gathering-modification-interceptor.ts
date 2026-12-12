
import { UpdateMeetingModification } from '@/models/services/workshops/modification/writeModels/update-workshop-modification-model';
import { ModelInterceptorContract } from 'cast-response';

export class UpdateGatheringModificationInterceptor
  implements ModelInterceptorContract<UpdateMeetingModification>
{
  send(model: Partial<UpdateMeetingModification>): Partial<UpdateMeetingModification> {
    return model;
  }

  receive(model: UpdateMeetingModification): UpdateMeetingModification   {
    return model;
  }
}
