import { LocationHeaderDataModel } from './location-header-data';
import { LocationMainDataModel } from './location-main-data';

/**
 * بيانات الحساب و بيانات المقر
 * capabilities-headquarters/GetLocationDataById/{id}
 */
export interface LocationAccountDetailsModel {
  headerData: LocationHeaderDataModel;
  mainData: LocationMainDataModel;
}
