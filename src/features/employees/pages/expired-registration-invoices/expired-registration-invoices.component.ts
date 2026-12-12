import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { DIALOG_ENUM } from '@/enums/dialog-enum';
import { EXPIRED_INVOICE_SEARCH_BY_ENUM } from '@/enums/expired-invoice-search-by-enum';
import { ExpiredInvoiceSearchOption } from '@/models/payment/expired-invoice-search-option';
import { InvoiceDetails } from '@/models/payment/invoice-details';
import { InvoiceService } from '@/services/payment/payment.service';
import { AlertService } from '@/services/shared/alert.service';
import { ConfirmationService } from '@/services/shared/confirmation.service';
import { DatePipe, Location } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { InvoiceExtendedModalComponent } from './invoice-extended-modal/invoice-extended-modal.component';

@Component({
  selector: 'app-expired-registration-invoices',
  standalone: true,
  imports: [TranslateModule, InputTextModule, FormsModule, DatePipe, PageBreadcrumbComponent],
  templateUrl: './expired-registration-invoices.component.html',
  styleUrl: './expired-registration-invoices.component.scss',
})
export class ExpiredRegistrationInvoicesComponent {
  private readonly matDialog = inject(MatDialog);
  private readonly invoiceService = inject(InvoiceService);
  private readonly alertService = inject(AlertService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly translateService = inject(TranslateService);
  private readonly location = inject(Location);

  breadcrumbs: MenuItem[] = [{ label: 'EXPIRED_REGISTRATION_INVOICES.TITLE' }];

  readonly searchOptions: ExpiredInvoiceSearchOption[] = [
    {
      id: 'search-by-link-account',
      searchBy: EXPIRED_INVOICE_SEARCH_BY_ENUM.LINKED_ACCOUNT_REQUEST_NUMBER,
      labelKey: 'EXPIRED_REGISTRATION_INVOICES.LINK_ACCOUNT_REQUEST_NUMBER',
    },
    // {
    //   id: 'search-by-service',
    //   searchBy: EXPIRED_INVOICE_SEARCH_BY_ENUM.SERVICE_REQUEST_NUMBER,
    //   labelKey: 'EXPIRED_REGISTRATION_INVOICES.SERVICE_REQUEST_NUMBER',
    // },
    {
      id: 'search-by-invoice',
      searchBy: EXPIRED_INVOICE_SEARCH_BY_ENUM.INVOICE_NUMBER,
      labelKey: 'EXPIRED_REGISTRATION_INVOICES.INVOICE_NUMBER',
    },
  ];

  selectedOption = this.searchOptions[0];
  searchValue = '';

  // The expired invoice found by the last search - the one that can be extended
  invoice: InvoiceDetails | null = null;
  // True once a search has completed: shows the invoice details or the empty state
  searched = false;

  selectOption(option: ExpiredInvoiceSearchOption): void {
    this.selectedOption = option;
    this.searchValue = '';
    this.clearResult();
  }

  search(): void {
    const value = this.searchValue.trim();
    if (!value) {
      return;
    }

    this.invoiceService.getExpiredInvoice(this.selectedOption.searchBy, value).subscribe({
      next: (invoice) => {
        this.invoice = invoice;
        this.searched = true;
      },
      error: (error: HttpErrorResponse) => {
        this.clearResult();
        this.showError(error);
      },
    });
  }

  reset(): void {
    this.selectedOption = this.searchOptions[0];
    this.searchValue = '';
    this.clearResult();
  }

  openExtendConfirm(): void {
    this.confirmationService
      .open({
        messages: [
          'EXPIRED_REGISTRATION_INVOICES.EXTEND_CONFIRM_MESSAGE',
          'EXPIRED_REGISTRATION_INVOICES.EXTEND_CONFIRM_QUESTION',
        ],
        confirmText: 'EXPIRED_REGISTRATION_INVOICES.EXTEND_INVOICE',
        cancelText: 'EXPIRED_REGISTRATION_INVOICES.CANCEL',
        confirmButtonClass: 'green-btn',
        cancelButtonClass: 'cancel-btn',
        spreadButtons: true,
      })
      .afterClosed()
      .subscribe((result) => {
        if (result === DIALOG_ENUM.OK) {
          this.extendInvoice();
        }
      });
  }

  goBack(): void {
    this.location.back();
  }

  private extendInvoice(): void {
    if (!this.invoice) {
      return;
    }

    this.invoiceService.renewInvoice(this.invoice.id).subscribe({
      next: (newInvoice) => {
        // The found invoice is no longer the one to extend
        this.clearResult();
        this.matDialog.open(InvoiceExtendedModalComponent, {
          width: '100%',
          maxWidth: '1128px',
          data: newInvoice,
        });
      },
      error: (error: HttpErrorResponse) => this.showError(error),
    });
  }

  private clearResult(): void {
    this.invoice = null;
    this.searched = false;
  }

  private showError(error: HttpErrorResponse): void {
    const key = 'COMMON.' + error?.error?.error?.messageKey;
    const isTranslated = this.translateService.instant(key) !== key;
    this.alertService.showErrorMessage({ messages: [isTranslated ? key : 'COMMON.UNKNOWN_ERROR'] });
  }
}
