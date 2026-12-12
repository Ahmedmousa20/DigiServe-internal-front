import { WriteSpeakerEventModel } from "./write-speaker-event-model";

export class WriteSpeakerModel {
  id!: number;
  fullNameAr?: string | null;
  fullNameEn?: string | null;

  /** رقم بطاقة الاحوال */
  ssn?: string | null;

  /** تاريخ الميلاد */
  birthDate?: string | Date | null; // DateTime -> ISO string (e.g. "2026-02-10T00:00:00Z")

  /** الجنسية بالعربية */
  fkNationalityId?: number | null;

  /** الجنس */
  fkGenderId?: number | null;

  /** مستوي التعليم */
  fkEducationLevelId?: number | null;

  /** البريد الالكتروني */
  email?: string | null;

  isEmailVerified!: boolean;

  /** المدينة */
  fkCityId?: number | null;

  /** المنطقة */
  fkRegionId?: number | null;

  /** بلد الاقامة */
  fkResidenceCountryId!: number;

  /** رمز الدولة */
  countryCode?: string | null; // [StringLength(5)]

  /** التخصص */
  speciality?: string | null;

  /** الصورة الشخصية */
  personalPhotoId?: string | null;

  /** نبذة تعريفية */
  bio?: string | null; // [StringLength(250)]

  /** سجل تجاري او وثيقة تثبت ترخيص المهنة */
  licenseDocId?: string | null;

  /** رقم الهاتف */
  phone?: string | null;

  /** هل سبق وتم المشاركة بفعاليات سابقة */
  hasOldActivitiesAsSpeaker!: boolean;
  rulesAndTermsAcceptance!: boolean;

  speakerEvents?: WriteSpeakerEventModel[] | null;
}
