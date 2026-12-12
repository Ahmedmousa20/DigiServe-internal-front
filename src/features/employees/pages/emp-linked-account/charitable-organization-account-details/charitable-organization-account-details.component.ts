import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { LanguageService } from '@/services/shared/language.service';
import { CookieService } from '@/services/shared/cookie.service';
import { CommonModule, DatePipe, NgIf } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { AccordionModule } from 'primeng/accordion';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { PillPaymentTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { FileUploadService } from '../../../../../shared/file-upload';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { LocalStorageService } from '@/services/shared/local-storage.service';
import { LOCALSTORAGE_ENUM } from '@/enums/local-storage-enum';
import { LINKED_ACCOUNT_REQUEST_STATUS } from '@/enums/linked-account-status';
import { ReplyMessageService } from '@/services/reply-message/reply-message.service';
import { AlertService } from '@/services/shared/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { filter, Subject, switchMap, takeUntil } from 'rxjs';
import { NotesRequestModalComponent } from '../../../../../shared/notes-request-modal/notes-request-modal.component';
import { ConfirmModalComponent } from '@/features/confirm-modal/confirm-modal.component';
import { AttachmentOneFilePreviewComponent } from '../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { InvoiceService } from '@/services/payment/payment.service';
import { SharedAccountsDesicionSectionComponent } from '@/features/employees/shared/shared-accounts-desicion-section/shared-accounts-desicion-section.component';

@Component({
  selector: 'app-charitable-organization-account-details',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    DatePipe,
    TranslateModule,
    TranslatePipe,
    PillPaymentTabComponent,
    NgIf,
    AttachmentOneFilePreviewComponent,
    CommonModule,
    SharedAccountsDesicionSectionComponent
    
  ],
  templateUrl: './charitable-organization-account-details.component.html',
  styleUrl: './charitable-organization-account-details.component.scss',
})
export class CharitableOrganizationAccountDetailsComponent implements OnInit {
  // #region injects
  items: MenuItem[] | undefined;
  dialog = inject(MatDialog);
  activatedRoute = inject(ActivatedRoute);
  languageService = inject(LanguageService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  linkedaccountservice = inject(LinkedAccountService);
  alertsService = inject(AlertService);
  invoiceService = inject(InvoiceService);
  private readonly cookieService = inject(CookieService);
  translateService = inject(TranslateService);
  private destroy$ = new Subject<void>();

  LINKED_ACCOUNT_REQUEST_STATUS = LINKED_ACCOUNT_REQUEST_STATUS;
  dialogSize2 = {
    width: '100%',
    maxWidth: '1024px',
  };

  replyMessageService = inject(ReplyMessageService);
  linkedAccount!: LinkedAccount | null;

  ngOnInit() {
    debugger;
    this.linkedAccount = this.activatedRoute.snapshot.data['data'] as LinkedAccount;
    this.initBreadcrumb();
    this.translateService.onLangChange.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.initBreadcrumb();
    });
  }

  private initBreadcrumb() {
    this.items = [
      { label: this.translateService.instant('ACCOUNTS.CHARITABLE_ORGANIZATION_ACCOUNT_TITLE') },
    ];
  }

  getPropretyArAndEnDynamic(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  getCurrentLanguage() {
    return this.languageService.getCurrentLanguage();
  }

  IsCurrentLangEnglish(): any {
    const isEnglish = this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
    return isEnglish;
  }

  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    if (!model) return '';
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? ((model[enKey] as string) ?? '')
      : ((model[arKey] as string) ?? '');
  }

  //#region account actions

  private refreshRoute(): void {
    const url = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigateByUrl(url);
    });
  }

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

  canGenerateAnotherInvoice(): boolean {
    if (this.cookieService.hasReadOnlyRole()) {
      return false;
    }

    const expiryDate = this.linkedAccount?.invoice?.expiryDate;
    return (
      (expiryDate ? new Date() > new Date(expiryDate) : true) &&
      this.linkedAccount?.statusId == LINKED_ACCOUNT_REQUEST_STATUS.PENDING_INVOICE_PAYMENT
    );
  }

  reIssueInvoice() {
    if (!this.canGenerateAnotherInvoice()) {
      return;
    }

    const linkedAccountId = this.linkedAccount?.id;
    if (!linkedAccountId) {
      return;
    }
    this.invoiceService.createInvoiceForLinkedAccount(linkedAccountId).subscribe({
      next: () => {
        this.alertsService.showSuccessMessage({
          messages: [this.translateService.instant('LINKED_ACCOUNT.INVOICE_GENERATED')],
        });
        this.refreshRoute();
      },
      error: () => {
        this.alertsService.showErrorMessage({
          messages: [this.translateService.instant('LINKED_ACCOUNT.INVOICE_GENERATION_FAILED')],
        });
      },
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  //#endregion
}
