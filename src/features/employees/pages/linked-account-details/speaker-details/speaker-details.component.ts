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

@Component({
  selector: 'app-speaker-details',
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
  templateUrl: './speaker-details.component.html',
  styleUrl: './speaker-details.component.scss',
})
export class SpeakerDetailsComponent implements OnInit {
  // attendance: any[] = [];
  items: MenuItem[] | undefined;
  tabValue = '0';
  resolvedData?: any;
  headerData?: any;
  speakerMainData?: any;
  addressData?: any;
  invoiceData?: any;
  availableServices?: any;
  speakerPastEvents?: any;
  //#region injects
  route = inject(ActivatedRoute);
  langService = inject(LanguageService);
  location = inject(Location);
  //#endregion
  ngOnInit(): void {
    this.items = [{ label: 'ENTITY_PROFILE.COMMON.ENTITY_ACCOUNT_DATA' }];
    this.resolvedData = this.route.snapshot.data['accountData'];
    this.headerData = this.resolvedData?.linkedAccountData?.data?.headerData;
    this.speakerMainData = this.resolvedData?.linkedAccountData?.data?.speakerMainData;
    this.addressData = this.resolvedData?.linkedAccountData?.data?.addressData;
    this.invoiceData = this.resolvedData?.linkedAccountData?.data?.invoiceData;
    this.availableServices = this.resolvedData?.linkedAccountData?.data?.availableServices;
    this.speakerPastEvents = this.resolvedData?.linkedAccountData?.data?.speakerPastEvents;
  }
  IsCurrentLangEnglish(): any {
    const isEnglish = this.langService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
    return isEnglish;
  }
  goBack(){
     this.location.back();
  }
}
