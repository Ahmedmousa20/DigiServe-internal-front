
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { LectureModificationSummaryInterceptor } from '../../../../../interceptors/services/lecture/Modification/lecture-modification-summary.interceptor';
import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { ModificationBaseRequestReadModel } from '@/models/services/workshops/modification/readModels/modification-base-request-read-model';
import { MeetingModificationReadModel } from '@/models/services/workshops/modification/readModels/meeting-modification-read-model';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { CustomValidators } from '@/validators/custom-validators';

const { send, receive } = new LectureModificationSummaryInterceptor();

@InterceptModel({ send, receive })
export class LectureModificationSummaryReadModel extends BaseCrudModel<
  LectureModificationSummaryReadModel,
  any
> {
  override $$__service_name__$$: string = 'lectureModificationSummaryService';

  declare id: number;

  // MAIN lecture request number (the parent)
  declare requestNumber: string;
  declare licenceNumber: number;
  declare lectureDate: number;
  declare baseRequest: ModificationBaseRequestReadModel;
  declare modification: MeetingModificationReadModel;
  declare requestActionLogs: RequestActionLog[];
  declare totalAttendees?: number;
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
