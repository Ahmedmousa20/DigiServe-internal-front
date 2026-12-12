import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ENTITY_TYPE_ENUM } from '@/enums/entity-type';
import { DatePipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { Accordion, AccordionContent, AccordionHeader, AccordionPanel } from 'primeng/accordion';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { ProfileData } from '@/models/features/orders/linked-account/profileData';
import { InvoiceEmptyStateComponent } from '../../../../../shared/empty-state/invoice-empty-state/invoice-empty-state.component';

/** A label / value row. `en` + `ar` hold a bilingual value, `value` a single one. */
interface DetailField {
  label: string;
  value?: any;
  en?: any;
  ar?: any;
  type?: 'date';
}

@Component({
  selector: 'app-external-users-linkrd-deails-modal',
  imports: [
    DatePipe,
    TranslateModule,
    AccordionPanel,
    AccordionHeader,
    AccordionContent,
    Accordion,
    InvoiceEmptyStateComponent,
  ],
  templateUrl: './external-users-linked-deails-modal.component.html',
  styleUrl: './external-users-linked-deails-modal.component.scss',
})
export class ExternalUsersLinkrdDeailsModalComponent implements OnInit {
  profileData: ProfileData | null = null;
  linkedAccount: LinkedAccount | null = null;

  titleKey = 'ACCOUNT_DETAILS.PAGE_TITLE';
  basicInfoFields: DetailField[] = [];
  addressFields: DetailField[] = [];
  entityName: DetailField = { label: 'LINKED_ACCOUNT.ENTITY_NAME' };
  entityEmail: DetailField = { label: 'ACCOUNT_DETAILS.ENTITY_EMAIL' };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private languageService: LanguageService
  ) {}

  ngOnInit(): void {
    // Resolved by ProfileDataResolver (GET /linked-accounts/GetProfileData/{id})
    this.profileData = (this.route.snapshot.data['data'] as ProfileData) ?? null;
    this.linkedAccount = this.profileData?.linkedAccount ?? null;
    this.titleKey = this.resolveTitleKey(this.entityTypeId);
    this.buildFields();
  }

  get entityTypeId(): number | undefined {
    return this.linkedAccount?.entityTypeId ?? this.profileData?.entityTypeId;
  }

  get invoice() {
    return this.linkedAccount?.invoice ?? this.profileData?.invoiceData ?? null;
  }

  get hasInvoice(): boolean {
    return !!this.invoice?.invoiceNumber;
  }

  goBack(): void {
    this.router.navigate(['/external-users-linked']);
  }

  getCurrentLanguage() {
    return this.languageService.getCurrentLanguage();
  }

  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    if (!model) return '';
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? ((model[enKey] as string) ?? '')
      : ((model[arKey] as string) ?? '');
  }

  /** The field's value in the current language (falling back to the other one). */
  fieldValue(field: DetailField): any {
    if (field.en === undefined && field.ar === undefined) return field.value;
    const isEnglish = this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
    return isEnglish ? field.en || field.ar : field.ar || field.en;
  }

  hasValue(field: DetailField): boolean {
    const value = this.fieldValue(field);
    return value !== null && value !== undefined && value !== '';
  }

  /** Page title per account type (same titles as the admin linked-account details page). */
  private resolveTitleKey(entityTypeId?: number): string {
    switch (entityTypeId) {
      case ENTITY_TYPE_ENUM.COMPANY:
        return 'ACCOUNTS.EXHIBITION_COMPANIES_ACCOUNT_TITLE';
      case ENTITY_TYPE_ENUM.PERSONAL_COMPANY:
        return 'ACCOUNTS.PRIVATE_SECTOR_COMPANIES_ACCOUNT_TITLE';
      case ENTITY_TYPE_ENUM.HOSTING_VENUE:
        return 'HEAD_QUARTERS_DETAILS.PAGE_TITLE';
      case ENTITY_TYPE_ENUM.SPEAKER:
        return 'SPEAKER.SPEAKER_PAGE_TITLE';
      case ENTITY_TYPE_ENUM.GOVERNMENT_ORGANIZATION:
        return 'COMMON.GOVERNMENTAL_ACCOUNTS';
      case ENTITY_TYPE_ENUM.PROFFESIONAL_SCIENTIFIC_HEALTH_ASSOCIATION:
        return 'ACCOUNTS.PROFESIONAL_ASSOCIATION_ACCOUNT_TITLE';
      case ENTITY_TYPE_ENUM.CHARITABLE_ORGANIZATION:
        return 'ACCOUNTS.CHARITABLE_ORGANIZATION_ACCOUNT_TITLE';
      case ENTITY_TYPE_ENUM.TRAINING_CENTER:
        return 'ACCOUNTS.TRAINING_CENTER_ACOUNT_TITLE';
      default:
        return 'ACCOUNT_DETAILS.REQUEST_TYPE_PRIVATE_SECTOR';
    }
  }

  // #region fields per entity type
  private buildFields(): void {
    const account: any = this.linkedAccount;
    const profile: any = this.profileData;

    switch (this.entityTypeId) {
      case ENTITY_TYPE_ENUM.HOSTING_VENUE:
        this.buildHostingVenueFields(
          profile?.capabilitiesHeadquarterMainData,
          profile?.addressData
        );
        break;
      case ENTITY_TYPE_ENUM.SPEAKER:
        this.buildSpeakerFields(profile?.speakerMainData);
        break;
      case ENTITY_TYPE_ENUM.GOVERNMENT_ORGANIZATION:
        this.buildGovernmentalFields(profile?.governmentMainData);
        break;
      case ENTITY_TYPE_ENUM.PROFFESIONAL_SCIENTIFIC_HEALTH_ASSOCIATION:
        this.buildOrganizationFields(account?.professionalScientificHealthAssociation);
        break;
      case ENTITY_TYPE_ENUM.CHARITABLE_ORGANIZATION:
        this.buildOrganizationFields(account?.charitableOrganization);
        break;
      case ENTITY_TYPE_ENUM.TRAINING_CENTER:
        this.buildOrganizationFields(account?.trainingCenter);
        break;
      default:
        // Companies (and any other type the backend stores on linkedAccount.company)
        this.buildCompanyFields(account?.company);
        break;
    }
  }

  private buildCompanyFields(company: any): void {
    this.basicInfoFields = [
      { label: 'ACCOUNT_DETAILS.UNION_NUMBER', value: company?.unionNumber },
      {
        label: 'ACCOUNT_DETAILS.COMPANY_TYPE',
        en: company?.activityCommercialType,
        ar: company?.activityCommercialTypeAr,
      },
      { label: 'ACCOUNT_DETAILS.COMPANY_NAME', en: company?.name, ar: company?.nameAr },
      { label: 'ACCOUNT_DETAILS.POST_BOX', value: company?.postNumber },
      { label: 'ACCOUNT_DETAILS.PHONE', value: company?.phoneNumber },
      { label: 'ACCOUNT_DETAILS.EMAIL', value: company?.email },
      { label: 'ACCOUNT_DETAILS.START_DATE', value: company?.startLicanceDate, type: 'date' },
      { label: 'ACCOUNT_DETAILS.END_DATE', value: company?.annualConfirmationDate, type: 'date' },
    ];
    this.addressFields = [
      { label: 'ACCOUNT_DETAILS.BUILDING_NUMBER', value: company?.buildingNumber },
      { label: 'ACCOUNT_DETAILS.DISTRICT', en: company?.regionName, ar: company?.regionNameAr },
      { label: 'ACCOUNT_DETAILS.STREET', value: company?.street },
      { label: 'ACCOUNT_DETAILS.CITY', en: company?.city, ar: company?.cityAr },
      { label: 'ACCOUNT_DETAILS.ADDITIONAL_NUMBER', value: company?.additionalNumber },
    ];
    this.entityName = { ...this.entityName, en: company?.name, ar: company?.nameAr };
    this.entityEmail = { ...this.entityEmail, value: company?.email };
  }

  private buildHostingVenueFields(venue: any, address: any): void {
    this.basicInfoFields = [
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.ESTABLISHMENT_OWNERSHIP',
        en: venue?.capabilitiesHeadquarterAccountOwnershipName,
        ar: venue?.capabilitiesHeadquarterAccountOwnershipNameAr,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.UNIFIED_ENTITY_NUMBER_PRIVATE_ONLY',
        value: venue?.capabilitiesHeadquarterUnionNumber,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.HEADQUARTERS_NAME_AR',
        value: venue?.capabilitiesHeadquarterNameAr,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.HEADQUARTERS_NAME_EN',
        value: venue?.capabilitiesHeadquarterNameEn,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.CEO_NAME',
        en: venue?.capabilitiesHeadquarterCEONameEn,
        ar: venue?.capabilitiesHeadquarterCEONameAr,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.COMMERCIAL_REGISTER_SOURCE',
        value: venue?.capabilitiesHeadquarterSourceOfCommercialLicense,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.BUSINESS_ACTIVITY_TYPE',
        value: venue?.capabilitiesHeadquarterCommercialActivityType,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.REGISTER_START_DATE',
        value: venue?.capabilitiesHeadquarterIssueDate,
        type: 'date',
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.REGISTER_END_DATE',
        value: venue?.capabilitiesHeadquarterDueDate,
        type: 'date',
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.IDENTITY_NUMBER',
        value: venue?.capabilitiesHeadquarterSSN,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.PROMOTIONAL_NAME',
        value: venue?.capabilitiesHeadquarterPromotionalName,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.HOSTING_VENUE_TYPE',
        en: venue?.capabilitiesHeadquarterTypeName,
        ar: venue?.capabilitiesHeadquarterTypeNameAr,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.ESTABLISHMENT_CLASSIFICATION',
        en: venue?.capabilitiesHeadquarterCategoryName,
        ar: venue?.capabilitiesHeadquarterCategoryNameAr,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.TOTAL_AREA_SQM',
        value: venue?.capabilitiesHeadquarterTotalArea,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.RECEPTION_AREA_SQM',
        value: venue?.capabilitiesHeadquarterTotalReceptionArea,
      },
      {
        label: 'ENTITY_PROFILE.HOSTING_VENUE.PARKING_SPACES_COUNT',
        value: venue?.capabilitiesHeadquarterNumberParkingSpaces,
      },
      { label: 'ACCOUNT_DETAILS.PHONE', value: venue?.capabilitiesHeadquarterPhone },
      { label: 'ACCOUNT_DETAILS.EMAIL', value: venue?.capabilitiesHeadquarterEmail },
    ];
    this.addressFields = [
      { label: 'ENTITY_PROFILE.COMPANY.BUILDING_NUMBER', value: address?.buildingNumber },
      { label: 'ENTITY_PROFILE.COMPANY.POSTAL_CODE', value: address?.postNumber },
      {
        label: 'ENTITY_PROFILE.COMPANY.DISTRICT',
        en: address?.regionName,
        ar: address?.regionNameAr,
      },
      { label: 'ENTITY_PROFILE.COMPANY.STREET', value: address?.street },
      { label: 'ENTITY_PROFILE.COMPANY.CITY', en: address?.city, ar: address?.cityAr },
      { label: 'ENTITY_PROFILE.COMPANY.SUB_NUMBER', value: address?.subNumber },
      { label: 'ENTITY_PROFILE.COMPANY.SHORT_ADDRESS', value: address?.shortAddress },
    ];
    this.entityName = {
      ...this.entityName,
      en: venue?.capabilitiesHeadquarterNameEn,
      ar: venue?.capabilitiesHeadquarterNameAr,
    };
    this.entityEmail = { ...this.entityEmail, value: venue?.capabilitiesHeadquarterEmail };
  }

  private buildSpeakerFields(speaker: any): void {
    this.basicInfoFields = [
      { label: 'ENTITY_PROFILE.SPEAKER.FULL_NAME_AR', value: speaker?.speakerFullNameAr },
      { label: 'ENTITY_PROFILE.SPEAKER.FULL_NAME_EN', value: speaker?.speakerFullNameEn },
      {
        label: 'ENTITY_PROFILE.SPEAKER.NATIONAL_ID_OR_RESIDENCE_OR_NATIONAL_NUMBER',
        value: speaker?.speakerSSN,
      },
      {
        label: 'ENTITY_PROFILE.SPEAKER.BIRTH_DATE',
        value: speaker?.speakerBirthDate,
        type: 'date',
      },
      {
        label: 'ENTITY_PROFILE.SPEAKER.NATIONALITY',
        en: speaker?.speakerNationality,
        ar: speaker?.speakerNationalityAr,
      },
      {
        label: 'ENTITY_PROFILE.SPEAKER.GENDER',
        en: speaker?.speakerGenderName,
        ar: speaker?.speakerGenderNameAr,
      },
      { label: 'ENTITY_PROFILE.SPEAKER.MOBILE_NUMBER', value: speaker?.speakerPhone },
      { label: 'ENTITY_PROFILE.SPEAKER.COUNTRY_CODE', value: speaker?.speakerCountryCode },
      { label: 'ENTITY_PROFILE.SPEAKER.EMAIL', value: speaker?.speakerEmail },
      {
        label: 'ENTITY_PROFILE.SPEAKER.EDUCATION_LEVEL',
        en: speaker?.speakerEducationLevel,
        ar: speaker?.speakerEducationLevelAr,
      },
      { label: 'ENTITY_PROFILE.SPEAKER.SPECIALITY', value: speaker?.speakerSpeciality },
      { label: 'ENTITY_PROFILE.SPEAKER.BIO', value: speaker?.speakerBio },
    ];
    this.addressFields = [
      {
        label: 'ENTITY_PROFILE.SPEAKER.COUNTRY_OF_RESIDENCE',
        en: speaker?.speakerCountryOfResidence,
        ar: speaker?.speakerCountryOfResidenceAr,
      },
      {
        label: 'ENTITY_PROFILE.SPEAKER.REGION',
        en: speaker?.speakerRegion,
        ar: speaker?.speakerRegionAr,
      },
      {
        label: 'ENTITY_PROFILE.SPEAKER.CITY',
        en: speaker?.speakerCity,
        ar: speaker?.speakerCityAr,
      },
    ];
    this.entityName = {
      ...this.entityName,
      en: speaker?.speakerFullNameEn,
      ar: speaker?.speakerFullNameAr,
    };
    this.entityEmail = { ...this.entityEmail, value: speaker?.speakerEmail };
  }

  private buildGovernmentalFields(government: any): void {
    this.basicInfoFields = [
      {
        label: 'ENTITY_PROFILE.GOVERNMENT.ORGANIZATION_CATEGORY',
        value: government?.organizationCategory,
      },
      { label: 'ENTITY_PROFILE.GOVERNMENT.ORGANIZATION_NAME', value: government?.name },
      { label: 'ENTITY_PROFILE.GOVERNMENT.PHONE', value: government?.phone },
      { label: 'ENTITY_PROFILE.GOVERNMENT.FAX', value: government?.faxCode },
      { label: 'ENTITY_PROFILE.GOVERNMENT.WEBSITE', value: government?.websiteUrl },
      { label: 'ENTITY_PROFILE.GOVERNMENT.EMAIL', value: government?.email },
    ];
    this.addressFields = [
      { label: 'ENTITY_PROFILE.GOVERNMENT.BUILDING_NUMBER', value: government?.buildingNumber },
      { label: 'ENTITY_PROFILE.GOVERNMENT.POSTAL_CODE', value: government?.mailboxCode },
      { label: 'ENTITY_PROFILE.GOVERNMENT.DISTRICT', value: government?.destrict },
      { label: 'ENTITY_PROFILE.GOVERNMENT.STREET', value: government?.street },
      { label: 'ENTITY_PROFILE.GOVERNMENT.CITY', value: government?.city },
      { label: 'ENTITY_PROFILE.GOVERNMENT.SUB_NUMBER', value: government?.subNumber },
      { label: 'ENTITY_PROFILE.GOVERNMENT.SHORT_ADDRESS', value: government?.shortAddress },
    ];
    this.entityName = { ...this.entityName, value: government?.name };
    this.entityEmail = { ...this.entityEmail, value: government?.email };
  }

  /** Professional associations, charitable organizations and training centers share one shape. */
  private buildOrganizationFields(organization: any): void {
    this.basicInfoFields = [
      { label: 'ACCOUNTS.UNIFIED_FACILITY_NUMBER', value: organization?.unionNumber },
      { label: 'ACCOUNTS.COMMERCIAL_ACTIVITY_TYPE', value: organization?.commercialActivityType },
      {
        label: 'ACCOUNTS.COMMERCIAL_LICENSE_SOURCE',
        value: organization?.sourceOfCommercialLicense,
      },
      { label: 'ACCOUNTS.ASSOCIATION_NAME', value: organization?.associationName },
      {
        label: 'ACCOUNTS.REGISTRY_START_DATE',
        value: organization?.registryStartDate,
        type: 'date',
      },
      { label: 'ACCOUNTS.REGISTRY_END_DATE', value: organization?.registryEndDate, type: 'date' },
      { label: 'ACCOUNTS.ASSOCIATION_TYPE', value: organization?.associationType },
      {
        label: 'ACCOUNTS.OWNER_OR_EXECUTIVE_MANAGER_NAME',
        value: organization?.ownerOrExecutiveManagerName,
      },
      { label: 'ACCOUNTS.IDENTITY_NUMBER', value: organization?.identityNumber },
      { label: 'ACCOUNTS.ENTITY_EMAIL', value: organization?.email },
      { label: 'ACCOUNTS.PROMOTIONAL_NAME', value: organization?.promotionalName },
      { label: 'ACCOUNTS.BALADY_LICENSE_NUMBER', value: organization?.baladyLicenseNumber },
      { label: 'ACCOUNTS.ASSOCIATION_LICENSE_NUMBER', value: organization?.licenseNumber },
    ];
    this.addressFields = [
      { label: 'ACCOUNTS.BUILDING_NUMBER', value: organization?.buildingNumber },
      { label: 'ACCOUNTS.POSTAL_CODE', value: organization?.postalCode },
      { label: 'ACCOUNTS.DISTRICT', value: organization?.district },
      { label: 'ACCOUNTS.STREET', value: organization?.street },
      { label: 'ACCOUNTS.CITY', value: organization?.city },
      { label: 'ACCOUNTS.SUB_NUMBER', value: organization?.subNumber },
      { label: 'ACCOUNTS.SHORT_ADDRESS', value: organization?.shortAddress },
    ];
    this.entityName = { ...this.entityName, value: organization?.associationName };
    this.entityEmail = { ...this.entityEmail, value: organization?.email };
  }
  // #endregion
}
