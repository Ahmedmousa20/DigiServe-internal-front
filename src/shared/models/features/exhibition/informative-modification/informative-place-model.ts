import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';

export class InformativePlaceModel {
  declare siteClassification: string;
  declare fkRegionId: string;
  declare fkCityId: string;
  declare workplanDocId: string;
  declare productOwnershipDocId: string;
  declare bokkEventLocationDocId: string;
  declare generalEventPlanDocId: string;
  declare fkLocationId: string;
  declare numberRegions: number;
  declare eventVenueSpace: string;
  declare amountOfRentedSpace: string;
  declare fkLocationCategoryId: string;
  declare halls: any[];
  declare neighborhood: string;
  declare street: string;
  declare locationDescription: string;
  declare municipalLicenseDocId: string;
  declare eventLayoutDocId: string;
  declare locationLink: string;
  declare isLocationCategoryPermenant: boolean;

  buildForm() {
    const {
      siteClassification,
      fkRegionId,
      fkCityId,
      workplanDocId,
      productOwnershipDocId,
      bokkEventLocationDocId,
      generalEventPlanDocId,
      fkLocationId,
      numberRegions,
      eventVenueSpace,
      amountOfRentedSpace,
      fkLocationCategoryId,
      halls,
      neighborhood,
      street,
      locationDescription,
      municipalLicenseDocId,
      eventLayoutDocId,
      locationLink,
      isLocationCategoryPermenant,
    } = this;

    return {
      fkRegionId: [fkRegionId, [Validators.required]],
      fkCityId: [fkCityId, [Validators.required]],
      workplanDocId: [workplanDocId, [Validators.required]],
      productOwnershipDocId: [productOwnershipDocId, [Validators.required]],
      bokkEventLocationDocId: [bokkEventLocationDocId, [Validators.required]],
      generalEventPlanDocId: [generalEventPlanDocId, [Validators.required]],
      fkLocationId: [fkLocationId, [Validators.required]],
      numberRegions: [numberRegions, [Validators.required]],
      eventVenueSpace: [eventVenueSpace],
      amountOfRentedSpace: [
        amountOfRentedSpace,
        [Validators.required, CustomValidators.pattern('MIN_NUM_1_9')],
      ],
      fkLocationCategoryId: [fkLocationCategoryId, [Validators.required]],
      halls: [halls, []],
      neighborhood: [
        neighborhood,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
        ],
      ],
      street: [
        street,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
        ],
      ],
      locationDescription: [
        locationDescription,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.DESC),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
        ],
      ],
      municipalLicenseDocId: [municipalLicenseDocId, [Validators.required]],
      eventLayoutDocId: [eventLayoutDocId, [Validators.required]],
      locationLink: [locationLink, [Validators.required, CustomValidators.pattern('URL')]],
      isLocationCategoryPermenant: [
        isLocationCategoryPermenant ? isLocationCategoryPermenant : true,
      ],
    };
  }
}
