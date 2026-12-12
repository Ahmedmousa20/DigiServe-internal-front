import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { VenueImagesModalComponent } from './venue-images-modal/venue-images-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CapabilitiesHeadquarter } from '@/models/features/linked-accounts/capabilities-headquarter';
import { ActivatedRoute, Router } from '@angular/router';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule, DatePipe } from '@angular/common';
import { AttachmentOneFilePreviewComponent } from '../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { PillPaymentTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { LINKED_ACCOUNT_REQUEST_STATUS } from '@/enums/linked-account-status';
import { ConfirmModalComponent } from '@/features/confirm-modal/confirm-modal.component';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { AlertService } from '@/services/shared/alert.service';
import { Subject, takeUntil } from 'rxjs';
import { SharedAccountsDesicionSectionComponent } from '@/features/employees/shared/shared-accounts-desicion-section/shared-accounts-desicion-section.component';
@Component({
  selector: 'app-hosting-venues-registratiom-details',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    TranslateModule,
    DatePipe,
    AttachmentOneFilePreviewComponent,
    PillPaymentTabComponent,
    CommonModule,
    SharedAccountsDesicionSectionComponent
    
  ],

  templateUrl: './hosting-venues-registratiom-details.component.html',
  styleUrl: './hosting-venues-registratiom-details.component.scss',
})
export class HostingVenuesRegistratiomDetailsComponent {
  items: MenuItem[] | undefined;
  dialog = inject(MatDialog);
  activatedRoute = inject(ActivatedRoute);
  languageService = inject(LanguageService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  linkedaccountservice = inject(LinkedAccountService);
  alertsService = inject(AlertService);
  translateService = inject(TranslateService);
  private destroy$ = new Subject<void>();

  LINKED_ACCOUNT_REQUEST_STATUS = LINKED_ACCOUNT_REQUEST_STATUS;

  data!: CapabilitiesHeadquarter;
  attendance: any[] = [];
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  ngOnInit() {
    this.data = this.activatedRoute.snapshot.data['data']?.data;
    console.log(this.data);
    this.attendance = [{}];
    this.initBreadcrumb();
    this.translateService.onLangChange.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.initBreadcrumb();
    });
  }
  private initBreadcrumb() {
    this.items = [{ label: this.translateService.instant('HEAD_QUARTERS_DETAILS.PAGE_TITLE') }];
  }
  openDialog(hall: any): void {
    const dialogRef = this.dialog.open(VenueImagesModalComponent as any, {
      ...this.dialogSize,
      data: {
        venueImages: hall?.hallGalleries,
      },
    });
    dialogRef.afterClosed().subscribe();
  }

  getPropretyArAndEnDynamic(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  getArAndEnProperty(item: any, baseProperty: string) {
    return this.languageService.getLocalizedValueArAndEn(item, baseProperty);
  }

  //#region account actions
  


  showSuccessMessage() {
    this.alertsService.showSuccessMessage({
      messages: [this.translateService.instant('LINKED_ACCOUNT.STATUS_UPDATED')],
    });
  }

  showErrorMessage() {
    this.alertsService.showErrorMessage({
      messages: [this.translateService.instant('LINKED_ACCOUNT.STATUS_UPDATE_FAILED')],
    });
  }

  back() {
    this.router.navigate(['linked-account-management']);
  }

  //#endregion
}
