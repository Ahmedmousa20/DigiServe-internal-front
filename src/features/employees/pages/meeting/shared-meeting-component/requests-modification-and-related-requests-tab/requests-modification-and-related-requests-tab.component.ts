import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { relatedRequestsModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { TableModule } from 'primeng/table';
import { TableEmptyStateComponent } from '../../../../../../shared/empty-state/table-empty-state/table-empty-state.component';
import { ReportAfterEventModalComponent } from '../../../../../../shared/report-after-event-modal/report-after-event-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { SERVICE_ID_ENUM } from '@/enums/service-id-enum';

@Component({
  selector: 'app-requests-modification-and-related-requests-tab',
  imports: [
    TableModule,
    CommonModule,
    NgClass,
    TableModule,
    TranslateModule,
    DatePipe,
    TableEmptyStateComponent,
  ],
  templateUrl: './requests-modification-and-related-requests-tab.component.html',
  styleUrl: './requests-modification-and-related-requests-tab.component.scss',
})
export class RequestsModificationAndRelatedRequestsTabComponent {
  @Input() relatedRequestsModel: relatedRequestsModel[] | undefined = [];

  langService = inject(LanguageService);
  private nav = inject(DynamicNavigationService);

  private applicationStatus = APPLICATION_STATUS_ENUM;
  serviceIdEnum = SERVICE_ID_ENUM;

  // same group as MyOrdersComponent
  underProcessingStatuses: number[] = [
    this.applicationStatus.UnderProcessing,
    this.applicationStatus.PendingRequestSelection,
    this.applicationStatus.AwaitingResponsibleDecision,
    this.applicationStatus.AwaitingManagerDecision,
    this.applicationStatus.AwaitingGeneralManagerDecision,
    this.applicationStatus.ReturnedAfterCompletingRequirements,
    this.applicationStatus.AwaitingModification,
    this.applicationStatus.ReturnedAfterModification,
  ];

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.langService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  getStatusStyle(statusId?: number | null) {
    if (!statusId) {
      return { badge: 'badge-gray', dot: 'dot-gray' };
    }

    // BLUE group → Under Processing
    if (this.underProcessingStatuses.includes(statusId)) {
      return { badge: 'badge-blue', dot: 'dot-blue' };
    }

    switch (statusId) {
      case this.applicationStatus.PendingCompletionOfRequirements:
        return { badge: 'badge-red', dot: 'dot-red' };

      case this.applicationStatus.PendingInvoicePayment:
        return { badge: 'badge-orange', dot: 'dot-orange' };

      case this.applicationStatus.LicenseIssued:
        return { badge: 'badge-green', dot: 'dot-green' };

      case this.applicationStatus.RequestClosedPaymentInvoiceExpired:
        return { badge: 'badge-gray', dot: 'dot-gray' };

      case this.applicationStatus.RequestRejected:
        return { badge: 'badge-red', dot: 'dot-red' };

      case this.applicationStatus.Draft:
      default:
        return { badge: 'badge-gray', dot: 'dot-gray' };
    }
  }

  goToRequest(row: relatedRequestsModel) {
    this.nav.navigate(row);
  }
  dialog = inject(MatDialog);

  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  reportAfterEvent(requestNumber: string, fkServiceId: number): void {
    const dialogRef = this.dialog.open(ReportAfterEventModalComponent as any, {
      ...this.dialogSize,
      data: {
        requestNumber: requestNumber,
        fkServiceId: fkServiceId,
      },
    });
    dialogRef.afterClosed().subscribe();
  }
}
