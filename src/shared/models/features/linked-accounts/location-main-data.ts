/**
 * بيانات المقر
 * capabilities-headquarters/GetLocationDataById/{id}
 */
export interface LocationMainDataModel {
  shortAddress: string | null;
  cityNameAr: string | null;
  cityNameEn: string | null;
  district: string | null;
  street: string | null;
  buildingNumber: string | null;
  postalCode: string | null;
  touristLicenseNumber: string | null;
}
