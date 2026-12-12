// import { BaseCrudModel } from '@/abstracts/base-crud-model';
// import { AbstractControl, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
// import { CustomValidators, isAfterValidator } from '@/validators/custom-validators';
// import { InterceptModel } from 'cast-response';
// import { UpdateGatheringModificationInterceptor } from '../../../../../interceptors/services/gathering/modifications/update-gathering-modification-interceptor';
// import { GatheringModificationUpdateService } from '@/services/Services/meetings/gathering/modification/gathering-modification-update.service';

// const { send, receive } = new UpdateGatheringModificationInterceptor();

// @InterceptModel({ send, receive })
// export class UpdateGatheringModification extends BaseCrudModel<
//   UpdateGatheringModification,
//   GatheringModificationUpdateService
// > {
//   override $$__service_name__$$: string = 'GatheringModificationUpdateService';

//   declare id: number;
//   declare nameAr: string;
//   declare nameEn: string;
//   declare shortName: string;
//   declare issueAppointment: string | Date;
//   declare dueAppointment: string | Date;
//   declare issueDateGregorian: string | Date;
//   declare dueDateGregorian: string | Date;
//   declare issueDateHijri?: string;
//   declare dueDateHijri?: string;

//   /** Build form for dialogs */
//   buildForm() {
//     return {
//       nameAr: [
//         this.nameAr,
//         [
//           Validators.required,
//           Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
//           CustomValidators.pattern('AR_NUM'),
//         ],
//       ],
//       nameEn: [
//         this.nameEn,
//         [
//           Validators.required,
//           Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
//           CustomValidators.pattern('ENG_NUM'),
//         ],
//       ],
//       shortName: [
//         this.shortName,
//         [Validators.required, Validators.maxLength(CustomValidators.defaultLengths.NAME_MAX)],
//       ],

//       issueAppointment: [this.issueAppointment, Validators.required],
//       dueAppointment: [this.dueAppointment, Validators.required],

//       issueDateGregorian: [this.issueDateGregorian, Validators.required],
//       dueDateGregorian: [this.dueDateGregorian, Validators.required],
//     };
//   }
//   formGroupValidators(): ValidatorFn {
//     return (form: AbstractControl): ValidationErrors | null => {
//       const errors: any = {};

//       const dateError = isAfterValidator('issueDateGregorian', 'dueDateGregorian')(form);
//       const timeError = isAfterValidator('issueAppointment', 'dueAppointment')(form);

//       if (dateError) errors['dateInvalid'] = true;
//       if (timeError) errors['timeInvalid'] = true;

//       return Object.keys(errors).length ? errors : null;
//     };
//   }
// }
