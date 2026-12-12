import { ReadLinkedAccountModel } from '../../linked-account-read-model';

export interface ReadGovernmentalModel {
  id: number;

  fullNameAr: string;
  fullNameEn: string;
  /** تصنيف الجهة */
  organizationCategory: string;

  fkLinkedAccountId: number;

  /** اسم الجهة */
  name: string;

  /** صندوق البريد */
  mailbox: string;

  /** الهاتف */
  phone: string;

  /** الفاكس */
  faxCode: string;

  /** البريد الالكتروني للجهة */
  email: string;

  /** رقم المبني */
  buildingNumber: string;

  /** الرمز البريدي */
  mailboxCode: string;

  /** الحي */
  destrict: string;

  /** الشارع */
  street: string;

  /** المدينة */
  city: string;

  /** الرقم الفرعي */
  subNumber: string;

  /** العنوان المختصر */
  shortAddress: string;

  /** الموقع الالكتروني */
  websiteUrl?: string | null;

  /** الموافقة */
  rulesAndTermsAcceptance: boolean;

  linkedAccount: ReadLinkedAccountModel;

  creationDate: Date;
}
