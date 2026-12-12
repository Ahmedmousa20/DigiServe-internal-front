import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { STATUS_ENUM } from '@/enums/status-enum';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-date',
  imports: [TranslatePipe, AccordionModule, TableModule, DatePipe, CommonModule],
  templateUrl: './date.component.html',
  styleUrl: './date.component.scss',
})
export class DateComponent {
  @Input() data: any | null = null;
  @Input() inbox: any | null = null;

  @Output() edit = new EventEmitter<void>();
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  onEditClick() {
    this.edit.emit();
  }
  targetGroupsAr = '';
  targetGroupsEn = '';

  paymentMethodsAr = '';
  paymentMethodsEn = '';
  languageService = inject(LanguageService);

  ngOnInit() {
    this.setLookupsStrings();
  }

  setLookupsStrings() {
    this.targetGroupsAr = (this.data?.informativeTargetGroups ?? [])
      .map((x: any) => x?.targetGroup?.lookupAr)
      .filter(Boolean)
      .join(' + ');

    this.targetGroupsEn = (this.data?.informativeTargetGroups ?? [])
      .map((x: any) => x?.targetGroup?.lookupEn)
      .filter(Boolean)
      .join(' + ');

    this.paymentMethodsAr = (this.data?.informativePaymentMethods ?? [])
      .map((x: any) => x?.paymentMethod?.lookupAr)
      .filter(Boolean)
      .join(' + ');

    this.paymentMethodsEn = (this.data?.informativePaymentMethods ?? [])
      .map((x: any) => x?.paymentMethod?.lookupEn)
      .filter(Boolean)
      .join(' + ');
  }

  get targetGroupsText(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.targetGroupsAr
        : this.targetGroupsEn) || '-'
    );
  }

  get paymentMethodsText(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.paymentMethodsAr
        : this.paymentMethodsEn) || '-'
    );
  }

  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.data?.applicationInbox ?? this.inbox,
      this.cookieService.getUserRole() ?? []
    );
  }
}
