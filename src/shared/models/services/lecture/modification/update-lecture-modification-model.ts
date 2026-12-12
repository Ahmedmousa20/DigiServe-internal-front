import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { AbstractControl, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { CustomValidators, isAfterValidator } from '@/validators/custom-validators';
import { InterceptModel } from 'cast-response';
import { UpdateLectureModificationInterceptor } from '../../../../../interceptors/services/lecture/Modification/update-lecture-modification.Interceptor';

const { send, receive } = new UpdateLectureModificationInterceptor();

@InterceptModel({ send, receive })
export class UpdateLectureModification extends BaseCrudModel<UpdateLectureModification, any> {
  override $$__service_name__$$: string = 'LectureModificationUpdateService';

  declare requestNumber: string;
  declare id: number;
  declare fkParentId: number;
  declare nameAr: string;
  declare nameEn: string;
  declare shortName: string;
  declare issueAppointment: string | Date;
  declare dueAppointment: string | Date;
  declare lectureDate: string | Date;

  /** Build form for dialogs */
  buildForm() {
    return {
      nameAr: [
        this.nameAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],
      nameEn: [
        this.nameEn,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],
      shortName: [
        this.shortName,
        [Validators.required, Validators.maxLength(CustomValidators.defaultLengths.NAME_MAX)],
      ],
      lectureDate: [this.lectureDate, Validators.required],
      issueAppointment: [this.issueAppointment, Validators.required],
      dueAppointment: [this.dueAppointment, Validators.required],

      //   issueDateGregorian: [this.issueDateGregorian, Validators.required],
      //   dueDateGregorian: [this.dueDateGregorian, Validators.required],
    };
  }
  formGroupValidators(): ValidatorFn {
    return (form: AbstractControl): ValidationErrors | null => {
      const errors: any = {};

      const dateError = isAfterValidator('issueDateGregorian', 'dueDateGregorian')(form);
      //   const timeError = isAfterValidator('issueAppointment', 'dueAppointment')(form);

      if (dateError) errors['dateInvalid'] = true;
      //   if (timeError) errors['timeInvalid'] = true;

      return Object.keys(errors).length ? errors : null;
    };
  }
}
