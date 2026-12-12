import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TabsModule } from 'primeng/tabs';
import { TableModule } from 'primeng/table';
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionModule,
  AccordionPanel,
} from 'primeng/accordion';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { AccountDetailsInboxListComponent } from '@/features/employees/shared/shared-decision-section/account-details/account-details-inbox-list/account-details-inbox-list.component';
import { AccountDetailsDataComponent } from '@/features/employees/shared/shared-decision-section/account-details/account-details-data/account-details-data.component';
import { ActivatedRoute } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LanguageService } from '@/services/shared/language.service';
import { PillPaymentTabComponent } from '../../meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { AttachmentOneFilePreviewComponent } from '../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { MatDialog } from '@angular/material/dialog';
import { VenueImagesModalComponent } from './venue-images-modal/venue-images-modal.component';

@Component({
  selector: 'app-host-venues-details',
  standalone: true,
  imports: [
    CommonModule,
    PageBreadcrumbComponent,
    TabsModule,
    AccordionPanel,
    AccordionHeader,
    AccordionContent,
    Accordion,
    TableModule,
    AccordionModule,
    DatePickerModule,
    SelectModule,
    InputTextModule,
    TranslateModule,
    AccountDetailsInboxListComponent,
    AccountDetailsDataComponent,
    PillPaymentTabComponent,
    AttachmentOneFilePreviewComponent
  ],
  templateUrl: './host-venues-details.component.html',
  styleUrl: './host-venues-details.component.scss',
})
export class HostVenuesDetailsComponent implements OnInit {
  // attendance: any[] = [];
  items: MenuItem[] | undefined;
  tabValue = '0';
  resolvedData?: any;
  headerData?: any;
  capabilitiesHeadquarterMainData?: any;
  addressData?: any;
  invoiceData?: any;
  availableServices?: any;
dialog = inject(MatDialog);
dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  //#region injects
  route = inject(ActivatedRoute);
  langService = inject(LanguageService);
  location = inject(Location);
  //#endregion
  ngOnInit(): void {
    this.items = [{ label: 'ENTITY_PROFILE.COMMON.ENTITY_ACCOUNT_DATA' }];
    this.resolvedData = this.route.snapshot.data['accountData'];
    this.headerData = this.resolvedData?.linkedAccountData?.data?.headerData;
    this.capabilitiesHeadquarterMainData = this.resolvedData?.linkedAccountData?.data?.capabilitiesHeadquarterMainData;
    this.addressData = this.resolvedData?.linkedAccountData?.data?.addressData;
    this.invoiceData = this.resolvedData?.linkedAccountData?.data?.invoiceData;
    this.availableServices = this.resolvedData?.linkedAccountData?.data?.availableServices;
  }
  IsCurrentLangEnglish(): any {
    const isEnglish = this.langService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
    return isEnglish;
  }
  goBack(){
     this.location.back();
  }
  openDialog(hallGalleries: any): void {
    const dialogRef = this.dialog.open(VenueImagesModalComponent as any, {
      ...this.dialogSize,
      data: { images: hallGalleries },
    });
    dialogRef.afterClosed().subscribe();
  }
}
