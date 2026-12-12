import { LINKED_ACCOUNT_REQUEST_STATUS } from './../../../../../core/enums/linked-account-status';
import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { ActivatedRoute, Router } from '@angular/router';
import { LanguageService } from '@/services/shared/language.service';
import { DatePipe, NgIf } from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { AttachmentOneFilePreviewComponent } from '../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { AlertService } from '@/services/shared/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmModalComponent } from '@/features/confirm-modal/confirm-modal.component';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { filter, switchMap } from 'rxjs';
import { NotesRequestModalComponent } from '../../../../../shared/notes-request-modal/notes-request-modal.component';
import { ReplyMessageService } from '@/services/reply-message/reply-message.service';
import { SharedAccountsDesicionSectionComponent } from '@/features/employees/shared/shared-accounts-desicion-section/shared-accounts-desicion-section.component';

@Component({
  selector: 'app-speakers-registratiom-details',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    DatePipe,
    TranslatePipe,
    AttachmentOneFilePreviewComponent,
    NgIf,
    SharedAccountsDesicionSectionComponent
    
  ],
  templateUrl: './speakers-registratiom-details.component.html',
  styleUrl: './speakers-registratiom-details.component.scss',
})
export class SpeakersRegistratiomDetailsComponent {
  // #region injects
  route = inject(ActivatedRoute);
  router = inject(Router);
  languageService = inject(LanguageService);
  linkedaccountservice = inject(LinkedAccountService);
  alertsService = inject(AlertService);
  translateService = inject(TranslateService);
  dialog = inject(MatDialog);

  // #region Fields
  items: MenuItem[] | undefined;
  attendance: any[] = [];
  linkedAccount!: LinkedAccount | null;
  LINKED_ACCOUNT_REQUEST_STATUS = LINKED_ACCOUNT_REQUEST_STATUS;
  dialogSize2 = {
    width: '100%',
    maxWidth: '1024px',
  };

  replyMessageService = inject(ReplyMessageService);
  ngOnInit() {
    this.initBreadcrumb();
    this.attendance = [{}];
    this.resolveModel();
  }

  private initBreadcrumb() {
    this.items = [{ label: 'COMMON.SPEAKERS_ACCOUNTS' }];
  }

  resolveModel() {
    this.linkedAccount = this.route.snapshot.data['data'] as LinkedAccount;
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

  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    if (!model) return '';
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? ((model[enKey] as string) ?? '')
      : ((model[arKey] as string) ?? '');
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
}
