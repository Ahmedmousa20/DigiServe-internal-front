import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

import { CustomValidators } from '@/validators/custom-validators';

import { InternshipModificationSummaryInterceptor } from '../../../../../../interceptors/services/internships/modification/internship-modification-summary.interceptor';
import { ModificationBaseRequestReadModel } from '@/models/services/workshops/modification/readModels/modification-base-request-read-model';
import { InternshipModificationReadModel } from './internship-modification-read-model';
import { MeetingModificationReadModel } from '@/models/services/workshops/modification/readModels/meeting-modification-read-model';



const { send, receive } = new InternshipModificationSummaryInterceptor();

@InterceptModel({ send, receive })
export class InternshipModificationSummaryReadModel extends BaseCrudModel<
  InternshipModificationSummaryReadModel,
  any
> {
  override $$__service_name__$$: string = 'WorkshopModificationSummaryService';

  declare id: number;
  declare requestNumber: string;
  declare licenceNumber: number;
  declare baseRequest: ModificationBaseRequestReadModel;
  declare modification: MeetingModificationReadModel;
  declare totalAttendees?: number;

  get applicationInbox(): any {
    return this.modification?.applicationInbox;
  }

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
        generalEventPlanDocId: [mod?.generalEventPlanDocId ? [mod.generalEventPlanDocId] : [], []],
        bookingDocId: [mod?.bookingAttachmentDocId ? [mod.bookingAttachmentDocId] : [], []],
      },
    };
  }
}
