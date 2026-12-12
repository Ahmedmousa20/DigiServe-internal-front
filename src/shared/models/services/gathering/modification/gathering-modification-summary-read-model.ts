import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

import { CustomValidators } from '@/validators/custom-validators';
import { ModificationBaseRequestReadModel } from '../../workshops/modification/readModels/modification-base-request-read-model';
import { MeetingModificationReadModel } from '../../workshops/modification/readModels/meeting-modification-read-model';
import { GatheringModificationSummaryInterceptor } from '../../../../../interceptors/services/gathering/modifications/gathering-modification-summary.interceptor';
import { GatheringModificationSummaryService } from '@/services/Services/meetings/gathering/new/gathering-modification-summary.service';
import { RequestActionLog } from '../../request-action-log/request-action-log';




const { send, receive } = new GatheringModificationSummaryInterceptor();

@InterceptModel({ send, receive })
export class GatheringModificationSummaryReadModel extends BaseCrudModel<
  GatheringModificationSummaryReadModel,
  GatheringModificationSummaryService
> {
  override $$__service_name__$$: string = 'GatheringModificationSummaryService';
  declare id: number;

  // MAIN workshop request number (the parent)
  declare requestNumber: string;
  declare licenceNumber: number;

  declare baseRequest: ModificationBaseRequestReadModel;
  declare modification: MeetingModificationReadModel;
  declare totalAttendees?: number;
   declare requestActionLogs: RequestActionLog[];
  // keep compatibility for component usage
  get applicationInbox(): any {
    return this.modification?.applicationInbox;
  }



  /** Build the form structure for validation (edit fields are inside modification) */
  buildForm() {
    const mod = this.modification;

    return {
      controls: {
        nameAr: [
          mod?.nameAr,
          [
            Validators.required,
            Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
            Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
            CustomValidators.pattern('AR_NUM'),
          ],
        ],
        nameEn: [
          mod?.nameEn,
          [
            Validators.required,
            Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
            Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
            CustomValidators.pattern('ENG_NUM'),
          ],
        ],
        shortName: [
          mod?.shortName,
          [
            Validators.required,
            Validators.maxLength(CustomValidators.defaultLengths.NAME_MAX),
            Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          ],
        ],

        // docs (same control names you already use in HTML)
        generalEventPlanDocId: [mod?.generalEventPlanDocId ? [mod.generalEventPlanDocId] : [], []],
        bookingDocId: [mod?.bookingAttachmentDocId ? [mod.bookingAttachmentDocId] : [], []],
      },
    };
  }
}
