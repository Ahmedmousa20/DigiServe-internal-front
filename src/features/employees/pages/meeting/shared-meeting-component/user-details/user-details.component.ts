import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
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
import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { STATUS_ENUM } from '@/enums/status-enum';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { ApplicationInboxRequestFilter } from '@/models/features/applicationInboxRequest/applicationInboxRequest-filter';
import { userProfile } from '@/models/features/Login/Profile';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginationInfo } from '@/models/shared/response/pagination-info';
import { AccountRouterService } from '@/services/accounts/account-router.service';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { InboxStatusScopeService } from '@/services/features/application-inbox-request/inbox-status-scope.service';
import { CompanyService } from '@/services/Orders/company/company.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { PaginatorState, Paginator } from 'primeng/paginator';
import { UserDetailsModalComponent } from '../../../exhibition/awareness/modals/user-details-modal/user-details-modal.component';
import { TranslatePipe } from '@ngx-translate/core';
import { PickButtonComponent } from "../../../shared-buttons/pick-button/pick-button.component";
import { AccountDetailsInboxListComponent } from '@/features/employees/shared/shared-decision-section/account-details/account-details-inbox-list/account-details-inbox-list.component';
import { AccountDetailsDataComponent } from '@/features/employees/shared/shared-decision-section/account-details/account-details-data/account-details-data.component';

@Component({
  selector: 'app-user-details',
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
    AccountDetailsInboxListComponent,
    AccountDetailsDataComponent
  ],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.scss',
})
export class UserDetailsComponent implements OnInit {
  // attendance: any[] = [];
  items: MenuItem[] | undefined;
  tabValue = '0';
  resolvedData?: any;
  headerData?: any;
  //#region injects
  route = inject(ActivatedRoute);
  //#endregion
  ngOnInit(): void {
    this.items = [{ label: 'ENTITY_PROFILE.COMMON.ENTITY_ACCOUNT_DATA' }];
    this.resolvedData = this.route.snapshot.data['accountData'];
    this.headerData = this.resolvedData.linkedAccountData.data.headerData;
  }
}
