export default class ExternalUser {
  declare fullNameEn: string;
  declare fullNameAr: string;
  declare nationalId: string;
  declare email: string;
  declare phoneNumber: string;
  declare isActive: boolean;
  declare birthDate?: Date | string;
  declare nationalityNameAr?: string;
  declare nationalityNameEn?: string;
  declare genderAr?: string;
  declare genderEn?: string;
  declare educationLevelAr?: string;
  declare educationLevelEn?: string;
  declare regionNameAr?: string;
  declare regionNameEn?: string;
  declare cityAr?: string;
  declare cityEn?: string;
  declare nationalityId?: number;
  declare fkGenderId?: number;
  declare educationLevelId?: number;
  declare regionId?: number;
  declare fkCityId?: number;
}
