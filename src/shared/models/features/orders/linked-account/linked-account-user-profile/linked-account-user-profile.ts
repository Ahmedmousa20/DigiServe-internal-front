import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InterceptModel } from 'cast-response';
import { Validators } from '@angular/forms';
import { CustomValidators } from '@/validators/custom-validators';
import { FactoryService } from '@/services/factory-service';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';

export class LinkedAccountUserProfile {
  fullNameAr?: string;
  fullNameEn?: string;
  nationalityId?: number;
  nationalId?: number;
  genderNameAr?: string;
  genderNameEn?: string;
  nationalityNameAr?: string;
  nationalityNameEn?: string;
  cityNameAr?: string;
  cityNameEn?: string;
  regionNameAr?: string;
  regionNameEn?: string;
  educationLevelNameAr?: string;
  educationLevelNameEn?: string;
  educationLevelAr?: string;
  educationLevelEn?: string;
  birthDate?: string;
  email?: string;
  phoneNumber?: string;
  isActive?: boolean;

  private languageService?: LanguageService;

  /**
   * Returns localized full name based on current language
   */
  getFullName(): string {
    return this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? (this.fullNameEn ?? '')
      : (this.fullNameAr ?? this.fullNameEn ?? '');
  }
}
/**
 * Reactive form builder
 */
//   buildForm() {
//     const {
//       fullNameEn,
//       fullNameAr,
//       phoneNumber,
//       nationalId,
//       email,
//       nationalityId,
//       birthDate,
//       genderId,
//       educationLevelId,
//       cityId,
//       regionId,
//     } = this;

//     return {
//       fullNameEn: [
//         fullNameEn,
//         [
//           Validators.required,
//           Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
//           CustomValidators.pattern('ENG_NUM'),
//         ],
//       ],
//       fullNameAr: [
//         fullNameAr,
//         [
//           Validators.required,
//           Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
//           CustomValidators.pattern('AR_NUM'),
//         ],
//       ],

//       nationalId: [nationalId, [Validators.maxLength(50)]],
//       email: [email, [Validators.email, Validators.maxLength(150)]],
//       nationalityId: [nationalityId],
//       birthDate: [birthDate],
//       genderId: [genderId],
//       educationLevelId: [educationLevelId],
//       cityId: [cityId],
//       regionId: [regionId],
//     };
//   }
// }
