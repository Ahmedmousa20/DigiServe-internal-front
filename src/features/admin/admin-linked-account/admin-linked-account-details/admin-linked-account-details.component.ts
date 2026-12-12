import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ENTITY_TYPE_ENUM } from '@/enums/entity-type';
import { ESTABLISHMENT_OWNERSHIP_ENUM } from '@/enums/establishment-ownership-enum';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { ProfileData } from '@/models/features/orders/linked-account/profileData';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { LanguageService } from '@/services/shared/language.service';
import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { Accordion, AccordionContent, AccordionHeader, AccordionPanel } from 'primeng/accordion';
import { MenuItem } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { PillPaymentTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { VenueImagesModalComponent } from '@/features/employees/pages/linked-account-details/host-venues-details/venue-images-modal/venue-images-modal.component';
import { AttachmentOneFilePreviewComponent } from '../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';

/** Entity types whose details live in a nested object on the linked account. */
type OrganizationAccountKey =
  | 'professionalScientificHealthAssociation'
  | 'charitableOrganization'
  | 'trainingCenter';

interface DetailField {
  label: string;
  key: string;
  type?: 'date' | 'attachment';
}

/**
 * Admin "Account linking request management" details page.
 *
 * One page serves every entity type. The route resolves `GET /linked-accounts/GetProfileData/{id}`
 * (see `ProfileDataResolver`) because the generic `GET /linked-accounts/{id}` carries no data for
 * speakers or hosting venues. The template switches the entity-specific sections on `entityTypeId`
 * and keeps the manager / permissions / invoice sections common to all types.
 */
@Component({
  selector: 'app-admin-linked-account-details',
  imports: [
    PageBreadcrumbComponent,
    DatePipe,
    TranslateModule,
    AccordionPanel,
    AccordionHeader,
    AccordionContent,
    Accordion,
    TableModule,
    PillPaymentTabComponent,
    AttachmentOneFilePreviewComponent,
  ],
  templateUrl: './admin-linked-account-details.component.html',
  styleUrl: './admin-linked-account-details.component.scss',
})
export class AdminLinkedAccountDetailsComponent implements OnInit {
  // #region injects
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private languageService = inject(LanguageService);
  private dialog = inject(MatDialog);
  // #endregion

  // #region fields
  readonly entityTypeEnum = ENTITY_TYPE_ENUM;
  profileData: ProfileData | null = null;
  linkedAccount: LinkedAccount | null = null;
  titleKey = 'ADMIN_LINKED_ACCOUNT.PAGE_TITLE';
  items: MenuItem[] = [];

  /** Basic-info fields shared by professional associations, charities and training centers. */
  readonly organizationBasicFields: DetailField[] = [
    { label: 'ACCOUNTS.UNIFIED_FACILITY_NUMBER', key: 'unionNumber' },
    { label: 'ACCOUNTS.COMMERCIAL_ACTIVITY_TYPE', key: 'commercialActivityType' },
    { label: 'ACCOUNTS.COMMERCIAL_LICENSE_SOURCE', key: 'sourceOfCommercialLicense' },
    { label: 'ACCOUNTS.ASSOCIATION_NAME', key: 'associationName' },
    { label: 'ACCOUNTS.REGISTRY_START_DATE', key: 'registryStartDate', type: 'date' },
    { label: 'ACCOUNTS.REGISTRY_END_DATE', key: 'registryEndDate', type: 'date' },
    { label: 'ACCOUNTS.ASSOCIATION_TYPE', key: 'associationType' },
    { label: 'ACCOUNTS.OWNER_OR_EXECUTIVE_MANAGER_NAME', key: 'ownerOrExecutiveManagerName' },
    { label: 'ACCOUNTS.IDENTITY_NUMBER', key: 'identityNumber' },
    { label: 'ACCOUNTS.ENTITY_EMAIL', key: 'email' },
    { label: 'ACCOUNTS.PROMOTIONAL_NAME', key: 'promotionalName' },
    { label: 'ACCOUNTS.BALADY_LICENSE_NUMBER', key: 'baladyLicenseNumber' },
    { label: 'ACCOUNTS.ASSOCIATION_LICENSE_NUMBER', key: 'licenseNumber' },
    { label: 'ACCOUNTS.LICENSE_ATTACHMENT', key: 'licenseAttachmentDocId', type: 'attachment' },
  ];

  readonly organizationAddressFields: DetailField[] = [
    { label: 'ACCOUNTS.BUILDING_NUMBER', key: 'buildingNumber' },
    { label: 'ACCOUNTS.POSTAL_CODE', key: 'postalCode' },
    { label: 'ACCOUNTS.DISTRICT', key: 'district' },
    { label: 'ACCOUNTS.STREET', key: 'street' },
    { label: 'ACCOUNTS.CITY', key: 'city' },
    { label: 'ACCOUNTS.SUB_NUMBER', key: 'subNumber' },
    { label: 'ACCOUNTS.SHORT_ADDRESS', key: 'shortAddress' },
  ];
  // #endregion

  ngOnInit(): void {
    this.profileData = (this.route.snapshot.data['data'] as ProfileData) ?? null;
    this.linkedAccount = this.profileData?.linkedAccount ?? null;
    this.titleKey = this.resolveTitleKey(this.entityTypeId);
    this.items = [{ label: this.titleKey }];
  }

  // #region entity type
  get entityTypeId(): number | undefined {
    return this.linkedAccount?.entityTypeId ?? this.profileData?.entityTypeId;
  }

  /** Companies and any other type whose data the backend stores on `linkedAccount.company`. */
  get isCompanyAccount(): boolean {
    return (
      this.entityTypeId === ENTITY_TYPE_ENUM.COMPANY ||
      this.entityTypeId === ENTITY_TYPE_ENUM.PERSONAL_COMPANY ||
      !!this.linkedAccount?.company
    );
  }

  get isHostingVenue(): boolean {
    return this.entityTypeId === ENTITY_TYPE_ENUM.HOSTING_VENUE;
  }

  get isSpeaker(): boolean {
    return this.entityTypeId === ENTITY_TYPE_ENUM.SPEAKER;
  }

  get isGovernmental(): boolean {
    return this.entityTypeId === ENTITY_TYPE_ENUM.GOVERNMENT_ORGANIZATION;
  }

  get organizationAccountKey(): OrganizationAccountKey | null {
    switch (this.entityTypeId) {
      case ENTITY_TYPE_ENUM.PROFFESIONAL_SCIENTIFIC_HEALTH_ASSOCIATION:
        return 'professionalScientificHealthAssociation';
      case ENTITY_TYPE_ENUM.CHARITABLE_ORGANIZATION:
        return 'charitableOrganization';
      case ENTITY_TYPE_ENUM.TRAINING_CENTER:
        return 'trainingCenter';
      default:
        return null;
    }
  }
  // #endregion

  // #region section data
  get organizationData(): any {
    const key = this.organizationAccountKey;
    return key ? this.linkedAccount?.[key] : null;
  }

  get venueData(): any {
    return this.profileData?.capabilitiesHeadquarterMainData;
  }

  get venueHalls(): any[] {
    return this.venueData?.halls ?? [];
  }

  /** Raw capabilities-headquarter record (venue-level lookups the profile DTO lacks). */
  get venueDetails(): any {
    return this.profileData?.capabilitiesHeadquarter ?? null;
  }

  /**
   * Establishment ownership (private sector / governmental). Prefers the profile DTO's
   * name pair and falls back to the `ownership` lookup on the venue record.
   */
  get venueOwnershipName(): string {
    const ownership = this.venueDetails?.ownership;
    return this.localized(
      this.venueData?.capabilitiesHeadquarterAccountOwnershipName ??
        ownership?.name ??
        ownership?.nameEn,
      this.venueData?.capabilitiesHeadquarterAccountOwnershipNameAr ?? ownership?.nameAr
    );
  }

  /**
   * Governmental venues register without a commercial register, so the register-only fields
   * (unified number, register source, register start / end dates) are not shown for them.
   */
  get isGovernmentalVenue(): boolean {
    const ownershipId = this.venueDetails?.fkOwnershipId ?? this.venueDetails?.ownership?.id;
    return ownershipId === ESTABLISHMENT_OWNERSHIP_ENUM.GOVERNMENTAL;
  }

  /** Venue-level sub-classification; halls themselves carry no sub-category. */
  get venueSubCategoryName(): string {
    const subCategory = this.venueDetails?.subCategory;
    return this.localized(
      this.venueData?.capabilitiesHeadquarterSubCategoryName ??
        subCategory?.nameEn ??
        subCategory?.name,
      this.venueData?.capabilitiesHeadquarterSubCategoryNameAr ?? subCategory?.nameAr
    );
  }

  /** Hall rows carry no sub-category of their own today, so show the venue-level one. */
  hallSubCategoryName(hall: any): string {
    const own = this.localized(
      hall?.subCategoryNameEn ?? hall?.subCategoryName,
      hall?.subCategoryNameAr
    );
    return own !== '-' ? own : this.venueSubCategoryName;
  }

  get speakerData(): any {
    return this.profileData?.speakerMainData;
  }

  get speakerPastEvents(): any[] {
    return this.profileData?.speakerPastEvents ?? [];
  }

  get governmentData(): any {
    return this.profileData?.governmentMainData;
  }

  get addressData(): any {
    return this.profileData?.addressData;
  }

  get availableServices(): any[] {
    return this.profileData?.availableServices ?? this.linkedAccount?.availableServices ?? [];
  }

  get invoice() {
    return this.linkedAccount?.invoice ?? this.profileData?.invoiceData ?? null;
  }
  // #endregion

  // #region helpers
  isEnglish(): boolean {
    return this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
  }

  /** Picks the value for the current language, falling back to the other one, then to `-`. */
  localized(enValue?: string | null, arValue?: string | null): string {
    return (this.isEnglish() ? enValue || arValue : arValue || enValue) || '-';
  }

  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    if (!model) return '';
    return this.isEnglish() ? ((model[enKey] as string) ?? '') : ((model[arKey] as string) ?? '');
  }

  getPropretyArAndEnDynamic(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  getOrganizationFieldValue(field: DetailField): any {
    return this.organizationData?.[field.key];
  }

  openHallImages(hallGalleries: any): void {
    this.dialog.open(VenueImagesModalComponent as any, {
      width: '100%',
      maxWidth: '1024px',
      data: { images: hallGalleries },
    });
  }

  goBack(): void {
    this.router.navigate(['/admin-linked-account']);
  }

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
        return this.isCompanyAccount
          ? 'ACCOUNT_DETAILS.REQUEST_TYPE_PRIVATE_SECTOR'
          : 'ADMIN_LINKED_ACCOUNT.PAGE_TITLE';
    }
  }
  // #endregion
}
