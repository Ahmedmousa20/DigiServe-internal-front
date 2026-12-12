import { SYSTEM_SETTING_ENUM } from './system-setting-enum';

export interface SystemSettingOption {
  id: number;
  nameEn: string;
  nameAr: string;
  value: SYSTEM_SETTING_ENUM;
}

export const SYSTEM_SETTING_OPTIONS: SystemSettingOption[] = [
  {
    id: 3,
    nameEn: 'General Settings',
    nameAr: 'إعدادات عامة',
    value: SYSTEM_SETTING_ENUM.GENERAL_SETTINGS,
  },
  {
    id: 4,
    nameEn: 'Meeting ',
    nameAr: ' اجتماع',
    value: SYSTEM_SETTING_ENUM.MEETING_SERVICE,
  },
  {
    id: 6,
    nameEn: 'Workshop ',
    nameAr: ' ورشة عمل',
    value: SYSTEM_SETTING_ENUM.WORKSHOP_SERVICE,
  },
  {
    id: 8,
    nameEn: 'Internship',
    nameAr: 'تدريب',
    value: SYSTEM_SETTING_ENUM.INTERNSHIP,
  },
  {
    id: 10,
    nameEn: 'Lecture',
    nameAr: 'محاضرة',
    value: SYSTEM_SETTING_ENUM.LECTURE,
  },
  {
    id: 12,
    nameEn: 'Informative',
    nameAr: 'تعريفي',
    value: SYSTEM_SETTING_ENUM.INFORMATIVE,
  },
  {
    id: 14,
    nameEn: 'Commercial',
    nameAr: 'تجاري',
    value: SYSTEM_SETTING_ENUM.COMMERCIAL,
  },
  {
    id: 16,
    nameEn: 'Consumptive',
    nameAr: 'استهلاكي',
    value: SYSTEM_SETTING_ENUM.CONSUMPTIVE,
  },
  {
    id: 18,
    nameEn: 'Employment',
    nameAr: 'توظيف',
    value: SYSTEM_SETTING_ENUM.EMPLOYMENT,
  },
  {
    id: 20,
    nameEn: 'Charitable',
    nameAr: 'خيري',
    value: SYSTEM_SETTING_ENUM.CHARITABLE,
  },
  {
    id: 22,
    nameEn: 'Conference',
    nameAr: 'مؤتمر',
    value: SYSTEM_SETTING_ENUM.CONFERENCE,
  },
  {
    id: 24,
    nameEn: 'Accompanying Commercial',
    nameAr: 'تجاري مصاحب',
    value: SYSTEM_SETTING_ENUM.ACCOMPANYING_COMMERCIAL,
  },
  {
    id: 26,
    nameEn: 'Forum',
    nameAr: 'منتدى',
    value: SYSTEM_SETTING_ENUM.FORUM,
  },
  {
    id: 28,
    nameEn: 'Seminar',
    nameAr: 'ندوة',
    value: SYSTEM_SETTING_ENUM.SEMINAR,
  },
  {
    id: 30,
    nameEn: 'Accompanying Consumptive',
    nameAr: 'استهلاكي مصاحب',
    value: SYSTEM_SETTING_ENUM.ACCOMPANYING_CONSUMPTIVE,
  },
];
