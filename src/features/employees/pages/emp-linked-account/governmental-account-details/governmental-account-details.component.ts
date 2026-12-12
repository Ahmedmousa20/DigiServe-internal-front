import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { ActivatedRoute, Router } from '@angular/router';
import { LanguageService } from '@/services/shared/language.service';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { AlertService } from '@/services/shared/alert.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { LINKED_ACCOUNT_REQUEST_STATUS } from './../../../../../core/enums/linked-account-status';
import { ConfirmModalComponent } from '@/features/confirm-modal/confirm-modal.component';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { NotesRequestModalComponent } from '../../../../../shared/notes-request-modal/notes-request-modal.component';
import { ReplyMessageService } from '@/services/reply-message/reply-message.service';
import { filter, switchMap } from 'rxjs';
import { SharedAccountsDesicionSectionComponent } from '@/features/employees/shared/shared-accounts-desicion-section/shared-accounts-desicion-section.component';
import { ProfileData } from '@/models/features/orders/linked-account/profileData';
import { AttachmentOneFilePreviewComponent } from "../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component";

@Component({
  selector: 'app-governmental-account-details',
  imports: [PageBreadcrumbComponent, AccordionModule, NgIf, NgFor, DatePipe, TranslatePipe, SharedAccountsDesicionSectionComponent, AttachmentOneFilePreviewComponent],
  templateUrl: './governmental-account-details.component.html',
  styleUrl: './governmental-account-details.component.scss',
})
export class GovernmentalAccountDetailsComponent {
  // #region injects
  route = inject(ActivatedRoute);
  router = inject(Router);
  languageService = inject(LanguageService);
  linkedaccountservice = inject(LinkedAccountService);
  alertsService = inject(AlertService);
  translateService = inject(TranslateService);
  LINKED_ACCOUNT_REQUEST_STATUS = LINKED_ACCOUNT_REQUEST_STATUS;
  private dialog = inject(MatDialog);
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  dialogSize2 = {
    width: '100%',
    maxWidth: '1024px',
  };

  replyMessageService = inject(ReplyMessageService);
  // #region fields
  linkedAccount!: LinkedAccount;
  profileData!: ProfileData;
  items: MenuItem[] | undefined;
  attendance: any[] = [];

  ngOnInit() {
    this.initBreadcrumb();
    this.resolveModel();
  }

  private initBreadcrumb() {
    this.items = [{ label: 'COMMON.GOVERNMENTAL_ACCOUNTS' }];
  }
  resolveModel() {
    debugger
    this.profileData = this.route.snapshot.data['data'] as ProfileData;
    this.linkedAccount = this.profileData?.linkedAccount;
  }

  translate(item: any, field: string): string {
    return this.languageService.getLocalizedValueDynamic(item, field);
  }

  getPropretyArAndEnDynamic(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  getCurrentLanguage() {
    return this.languageService.getCurrentLanguage();
  }
  IsCurrentLangEnglish() {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }
  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    if (!model) return '';
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? ((model[enKey] as string) ?? '')
      : ((model[arKey] as string) ?? '');
  }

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
}
