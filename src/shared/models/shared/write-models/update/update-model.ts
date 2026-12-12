import { startWith } from 'rxjs';
import { InterceptModel } from "cast-response";
import { BaseCrudModel } from "@/abstracts/base-crud-model";
import { UpdateWorkshopModificationInterceptor } from "../../../../../interceptors/services/workshops/modifications/update-workshop-modification-interceptor";
import { UpdateInternshipModificationService } from "@/services/Services/meetings/internships/modification/update-internship-modification.service";
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { CustomValidators, isAfterValidator, } from "@/validators/custom-validators";
import { UpdateServiceNameModel } from './update-name-model';
import { UpdateServiceDateModel } from './update-date-model';



const { send, receive } = new UpdateWorkshopModificationInterceptor();

export enum UPDATE_MODAL_TYPE {
  INTERNSHIP = 1,
  INTERNSHIP_MODIFICATION = 2
}
@InterceptModel({ send, receive })
export class UpdateServiceModel extends BaseCrudModel<
  UpdateServiceModel,
  UpdateInternshipModificationService
> {
  override $$__service_name__$$: string = 'UpdateInternshipModificationService';

  declare type: UPDATE_MODAL_TYPE;
  declare requestNumber: string;
  declare dateModel: UpdateServiceDateModel | null;
  declare nameModel: UpdateServiceNameModel | null;

  formGroupValidators(): ValidatorFn {
    return (form: AbstractControl): ValidationErrors | null => {
      const errors: any = {};

      const dateError = isAfterValidator(
        'dateModel.issueDateGregorian',
        'dateModel.dueDateGregorian'
      )(form);

      const timeError = isAfterValidator(
        'dateModel.issueAppointment',
        'dateModel.dueAppointment'
      )(form);

      if (dateError) errors['dateInvalid'] = true;
      if (timeError) errors['timeInvalid'] = true;

      return Object.keys(errors).length ? errors : null;
    };
  }

  buildUpdateNameModel(type: UPDATE_MODAL_TYPE, requestNumber: string, nameAr: string, nameEn: string, shortName: string): UpdateServiceModel {
    this.requestNumber = requestNumber;
    this.type = type;
    this.nameModel = {
      nameAr,
      nameEn,
      shortName
    };
    return this;
  }

  buildUpdateDateModel(type: UPDATE_MODAL_TYPE, requestNumber: string, issueDateGregorian: string | Date, dueDateGregorian: string | Date, issueAppointment: string | null, dueAppointment: string, issueDateHijri: string | null, dueDateHijri: string): UpdateServiceModel {
    this.requestNumber = requestNumber;
    this.type = type;
    this.dateModel = {
      issueAppointment,
      dueAppointment,
      issueDateGregorian,
      dueDateGregorian,
      issueDateHijri,
      dueDateHijri
    };
    return this;
  }


  static buildNameFormGroup(
    fb: FormBuilder,
    nameModel: UpdateServiceNameModel | null
  ): FormGroup {
    return fb.group({
      nameModel: fb.group({
        nameAr: [
          nameModel?.nameAr ?? null,
          [
            Validators.required,
            Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
            CustomValidators.pattern('AR_NUM'),
          ],
        ],
        nameEn: [
          nameModel?.nameEn ?? null,
          [
            Validators.required,
            Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
            CustomValidators.pattern('ENG_NUM'),
          ],
        ],
        shortName: [
          nameModel?.shortName ?? null,
          [
            Validators.required,
            Validators.maxLength(CustomValidators.defaultLengths.NAME_MAX),
          ],
        ],
      }),
    });
  }


  static buildDateFormGroup(
    fb: FormBuilder,
    dateModel: UpdateServiceDateModel | null,
    parseDate: (v: any) => Date | null,
    timeOnlyStringToDate: (v: any) => Date | null
  ): FormGroup {
    return fb.group({
      dateModel: fb.group({
        issueDateGregorian: [parseDate(dateModel?.issueDateGregorian), Validators.required],
        dueDateGregorian: [parseDate(dateModel?.dueDateGregorian), Validators.required],
        issueDateHijri: [{ value: dateModel?.issueDateHijri ?? '', disabled: true }],
        dueDateHijri: [{ value: dateModel?.dueDateHijri ?? '', disabled: true }],
        issueAppointment: [timeOnlyStringToDate(dateModel?.issueAppointment), Validators.required],
        dueAppointment: [timeOnlyStringToDate(dateModel?.dueAppointment), Validators.required],
      }),
    });
  }
}
