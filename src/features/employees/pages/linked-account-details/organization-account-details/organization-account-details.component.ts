import { CommonModule, Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { AccountDetailsDataComponent } from '@/features/employees/shared/shared-decision-section/account-details/account-details-data/account-details-data.component';
import { AccountDetailsInboxListComponent } from '@/features/employees/shared/shared-decision-section/account-details/account-details-inbox-list/account-details-inbox-list.component';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { LanguageService } from '@/services/shared/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { AccordionModule } from 'primeng/accordion';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TabsModule } from 'primeng/tabs';
import { AttachmentOneFilePreviewComponent } from '../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { PillPaymentTabComponent } from '../../meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';

type AccountKey =
  | 'professionalScientificHealthAssociation'
  | 'charitableOrganization'
  | 'trainingCenter';

interface DetailField {
  label: string;
  key: string;
  type?: 'date' | 'attachment' | 'link';
}

@Component({
  selector: 'app-organization-account-details',
  standalone: true,
  imports: [
    CommonModule,
    PageBreadcrumbComponent,
    TabsModule,
    AccordionModule,
    TranslateModule,
    AccountDetailsInboxListComponent,
    AccountDetailsDataComponent,
    PillPaymentTabComponent,
    AttachmentOneFilePreviewComponent,
  ],
  templateUrl: './organization-account-details.component.html',
  styleUrl: './organization-account-details.component.scss',
})
export class OrganizationAccountDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private langService = inject(LanguageService);
  private location = inject(Location);

  items: MenuItem[] | undefined;
  tabValue = '0';
  resolvedData?: any;
  headerData?: any;
  linkedAccount?: LinkedAccount | null;
  accountKey!: AccountKey;
  titleKey = 'ENTITY_PROFILE.COMMON.ENTITY_ACCOUNT_DATA';

  basicFields: DetailField[] = [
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

  addressFields: DetailField[] = [
    { label: 'ACCOUNTS.BUILDING_NUMBER', key: 'buildingNumber' },
    { label: 'ACCOUNTS.POSTAL_CODE', key: 'postalCode' },
    { label: 'ACCOUNTS.DISTRICT', key: 'destrict' },
    { label: 'ACCOUNTS.STREET', key: 'street' },
    { label: 'ACCOUNTS.CITY', key: 'city' },
    { label: 'ACCOUNTS.SUB_NUMBER', key: 'subNumber' },
    { label: 'ACCOUNTS.SHORT_ADDRESS', key: 'shortAddress' },
  ];

  ngOnInit(): void {
    this.resolvedData = this.route.snapshot.data['accountData'];
    this.linkedAccount = this.route.snapshot.data['linkedAccount'] as LinkedAccount | null;
    this.accountKey = this.route.snapshot.data['accountKey'] as AccountKey;
    this.titleKey = this.route.snapshot.data['titleKey'] ?? this.titleKey;
    this.headerData = this.resolvedData?.linkedAccountData?.data?.headerData;
    this.items = [{ label: this.titleKey }];
  }

  get accountData(): any {
    return this.linkedAccount?.[this.accountKey];
  }

  getCurrentLanguage() {
    return this.langService.getCurrentLanguage();
  }

  isCurrentLangEnglish(): boolean {
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
  }

  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    if (!model) return '';
    return this.isCurrentLangEnglish()
      ? ((model[enKey] as string) ?? '')
      : ((model[arKey] as string) ?? '');
  }

  getPropertyArAndEnDynamic(item: any, baseProperty: string) {
    return this.langService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  getFieldValue(field: DetailField): any {
    return this.accountData?.[field.key];
  }

  goBack(): void {
    this.location.back();
  }
}
