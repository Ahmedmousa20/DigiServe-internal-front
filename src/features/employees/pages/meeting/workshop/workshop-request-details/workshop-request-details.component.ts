import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { MatDialog } from '@angular/material/dialog';
import { SelectModule } from 'primeng/select';
import { TabsModule } from 'primeng/tabs';

import { AuditHistoryTabComponent } from '../../shared-meeting-component/audit-history-tab/audit-history-tab.component';
import { RequestsModificationAndRelatedRequestsTabComponent } from '../../shared-meeting-component/requests-modification-and-related-requests-tab/requests-modification-and-related-requests-tab.component';
import { PillPaymentTabComponent } from '../../shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { DecisionLogTabComponent } from '../../shared-meeting-component/decision-log-tab/decision-log-tab.component';
import {
  requestInfo,
  RequestInfoComponent,
} from '../../shared-meeting-component/request-info/request-info.component';
import { DecisionAndAgreementComponent } from '../../shared-meeting-component/decision-and-agreement/decision-and-agreement.component';

import {
  MeetingRequestCategoryAndAddressModel,
  WorkshopDetailsReadModel,
  HallModel,
  MeetingRequestOwnerDataModel,
  MeetingHostPlaceModel,
  MeetingRequestApprovalModel,
  MeetingRequestDataModel,
  ServiceModel,
  ApplicantInboxRequestModel,
  serviceAttachment,
  relatedRequestsModel,
} from '@/models/services/workshops/new/WorkshopReadModel';
import { dateToTimeOnlyString, formatDateToISO, timeOnlyToDate } from '@/utils/general-helper';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { CommonModule } from '@angular/common';
import { userProfile } from '@/models/features/Login/Profile';
import {
  ClassificationTitle,
  ClassificationTitleComponent,
} from '../../shared-meeting-component/order-data-shared-components/classification-title/classification-title.component';
import { EffectivenessDataComponent } from '../../shared-meeting-component/order-data-shared-components/effectiveness-data/effectiveness-data.component';
import { InputRestrictionDirective } from '../../../../../../shared/directives/input-restriction.directive';
import { EventOwnerComponent } from '../../shared-meeting-component/order-data-shared-components/event-owner/event-owner.component';
import { HostVenueComponent } from '../../shared-meeting-component/order-data-shared-components/host-venue/host-venue.component';
import { SupportingMaterialsEventComponent } from '../../shared-meeting-component/order-data-shared-components/supporting-materials-event/supporting-materials-event.component';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';

@Component({
  selector: 'app-workshop-request-details',
  standalone: true,
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    CommonModule,
    AuditHistoryTabComponent,
    RequestsModificationAndRelatedRequestsTabComponent,
    PillPaymentTabComponent,
    DecisionLogTabComponent,
    TabsModule,
    RequestInfoComponent,
    DecisionAndAgreementComponent,
    ClassificationTitleComponent,
    EffectivenessDataComponent,
    EventOwnerComponent,
    HostVenueComponent,
    SupportingMaterialsEventComponent,
  ],
  templateUrl: './workshop-request-details.component.html',
  styleUrl: './workshop-request-details.component.scss',
})
export class WorkshopRequestDetailsComponent {
  dialogSize = { width: '100%', maxWidth: '1024px' };
  tabValue = '0';

  // inject
  private dialog = inject(MatDialog);
  private route = inject(ActivatedRoute);
  private applicationInboxRequestService = inject(ApplicationInboxRequestService);

  // breadcrumb
  items?: MenuItem[];

  // ✅ typed model
  data!: WorkshopDetailsReadModel;

  ngOnInit(): void {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.data = this.route.snapshot.data['data'] as WorkshopDetailsReadModel;
  }

  // getters typed
  get category(): MeetingRequestCategoryAndAddressModel {
    return this.data.meetingRequestCategoryAndAddressModel;
  }

  get owner(): MeetingRequestOwnerDataModel {
    return this.data.meetingRequestOwnerDataModel;
  }
  get serviceAttachments(): serviceAttachment[] {
    return this.data.serviceAttachment;
  }
  get hostPlace(): MeetingHostPlaceModel {
    return this.data.meetingHostPlaceModel;
  }

  get approvals(): MeetingRequestApprovalModel {
    return this.data.meetingRequestApprovalModel;
  }

  get EffectivenessData(): any {
    return this.data.meetingRequestDataModel;
  }

  // invoice: لو نوع invoice عندك هو Invoice (مش InvoiceModel) عدّل النوع هنا أو احذف import InvoiceModel
  get invoice(): any | null {
    return (this.data.invoice as any) ?? null;
  }

  get service(): ServiceModel {
    return this.data.meetingRequestCategoryAndAddressModel.service;
  }
  get userProfile(): userProfile {
    return this.data.meetingRequestOwnerDataModel.creationUser;
  }
  get applicationInboxRequest(): ApplicationInboxRequest {
    return this.data.applicationInboxRequest;
  }
  get relatedRequestsModel(): relatedRequestsModel[] {
    return this.data.relatedRequestsModel;
  }

  /**
   * ✅ requestInfo typed بدل any
   * مع حماية null/undefined عشان لو أي object اتأخر/ناقص.
   */
  get requestInfo(): requestInfo {
    return {
      appNumber: this.data?.applicationInboxRequest?.applicationNumber ?? '—',
      serviceNameAr: this.service?.nameAr ?? '—',
      serviceNameEn: this.service?.name ?? '—',
      userFullNameAr: this.owner?.creationUser?.fullNameAr ?? '—',
      userFullNameEn: this.owner?.creationUser?.fullNameEn ?? '—',
      statusNameAr: this.applicationInboxRequest?.statusNameAr ?? '—',
      statusNameEn: this.applicationInboxRequest?.statusNameEn ?? '—',
      inboxCreationDate: this.applicationInboxRequest?.creationDate ?? '—',
      fkCompanyId: this.applicationInboxRequest?.fkCompanyId ?? '—',
      entityTypeId: this.applicationInboxRequest?.entityTypeId ?? '—',
      entityAr: this.applicationInboxRequest?.entityAr ?? '—',
      entityEn: this.applicationInboxRequest?.entityEn ?? '—',
      employeeNameAr: '_',
      employeeNameEn: '_',
      statusId: this.applicationInboxRequest?.fkStatusId ?? 0,
      managerLicenceNameAr: this.applicationInboxRequest?.managerLicenceNameAr ?? '—',
      managerLicenceNameEn: this.applicationInboxRequest?.managerLicenceNameEn ?? '—',
      generalManagerNameAr: this.applicationInboxRequest?.generalManagerNameAr ?? '—',
      generalManagerNameEn: this.applicationInboxRequest?.generalManagerNameEn ?? '—',
      fkLinkedAccountId: this.applicationInboxRequest?.fkLinkedAccountId,
      serviceId: this.applicationInboxRequest?.fkServiceId ?? 0,
      requestNumber: this.applicationInboxRequest?.requestNumber,
      fkStatusId: this.applicationInboxRequest?.fkStatusId ?? 0,
      licenseDocId: this.applicationInboxRequest?.licenseDocId,
      licenseDocIdEn: this.applicationInboxRequest?.licenseDocIdEn,
    };
  }
  get ClassificationTitle(): ClassificationTitle {
    return {
      ClassificationTypeAr: this.service.nameAr,
      ClassificationTypeEn: this.service.name,
      CategoryNameAr: this.category.category.nameAr,
      CategoryNameEn: this.category.category.nameEn,
      GroupNameAr: this.category.group.nameAr,
      GroupNameEn: this.category.group.name,
      economicSectionAr: this.category.economicSection.nameAr,
      economicSectionEn: this.category.economicSection.nameEn,
      participantTypeNameEn: this.category.participantType?.lookupEn ?? null,
      participantTypeNameAr: this.category.participantType?.lookupAr ?? null,
      descriptionAr: this.category.description,
      descriptionEn: this.category.description,
      internationalAttendeesNumber: this.category.internationalAttendeesNumber,
      localAttendeesNumber: this.category.localAttendeesNumber,
    };
  }
  // helper
}
