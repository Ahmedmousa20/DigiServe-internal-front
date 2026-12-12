import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { LanguageService } from '@/services/shared/language.service';
import { CookieService } from '@/services/shared/cookie.service';
import { DatePipe, NgIf } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { AccordionModule } from 'primeng/accordion';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { PillPaymentTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { LINKED_ACCOUNT_REQUEST_STATUS } from '@/enums/linked-account-status';
import { ENTITY_TYPE_ENUM } from '@/enums/entity-type';
import { InvoiceService } from '@/services/payment/payment.service';
import { AlertService } from '@/services/shared/alert.service';
import { SharedAccountsDesicionSectionComponent } from '@/features/employees/shared/shared-accounts-desicion-section/shared-accounts-desicion-section.component';

@Component({
  selector: 'app-companies-account-details',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    DatePipe,
    TranslateModule,
    TranslatePipe,
    PillPaymentTabComponent,
    NgIf,
    SharedAccountsDesicionSectionComponent
  ],
  templateUrl: './companies-account-details.component.html',
  styleUrl: './companies-account-details.component.scss',
})
export class CompaniesAccountDetailsComponent implements OnInit {
  // #region injects
  route = inject(ActivatedRoute);
  router = inject(Router);
  languageService = inject(LanguageService);
  alertsService = inject(AlertService);
  invoiceService = inject(InvoiceService);
  private readonly cookieService = inject(CookieService);
  translateService = inject(TranslateService);

  // #region fields
  linkedAccount!: LinkedAccount | null;
  items: MenuItem[] | undefined;
  titleKey = 'ACCOUNTS.EXHIBITION_COMPANIES_ACCOUNT_TITLE';

  ngOnInit() {
    this.resolveModel();
    this.initBreadcrumb();
  }

  /**
   * This page serves both company entity types (see AccountRouterService), so the
   * breadcrumb and heading follow the linked account's entity type instead of a fixed key.
   */
  private initBreadcrumb() {
    this.titleKey = this.resolveTitleKey();
    this.items = [{ label: this.titleKey }];
  }

  private resolveTitleKey(): string {
    const entityTypeId = this.linkedAccount?.entityTypeId ?? this.linkedAccount?.entityType?.id;
    return entityTypeId === ENTITY_TYPE_ENUM.PERSONAL_COMPANY
      ? 'ACCOUNTS.PRIVATE_SECTOR_COMPANIES_ACCOUNT_TITLE'
      : 'ACCOUNTS.EXHIBITION_COMPANIES_ACCOUNT_TITLE';
  }

  resolveModel() {
    const resolvedData = this.route.snapshot.data['data'];
    if (resolvedData) {
      this.linkedAccount = resolvedData;
    }
  }

  goBack(): void {
    this.router.navigate(['/linked-account-management']);
  }

  getCurrentLanguage() {
    return this.languageService.getCurrentLanguage();
  }

  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    if (!model) return '';
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? ((model[enKey] as string) ?? '')
      : ((model[arKey] as string) ?? '');
  }

  getPropretyArAndEnDynamic(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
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

  private refreshRoute(): void {
    const url = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigateByUrl(url);
    });
  }
}
