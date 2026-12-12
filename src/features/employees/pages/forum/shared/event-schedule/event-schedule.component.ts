import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { Conference } from '@/models/features/summit/conference/conference';
import { Forum } from '@/models/features/summit/forum/forum';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-event-schedule',
  imports: [
    DatePipe,
    TranslatePipe,
    CommonModule
  ],
  templateUrl: './event-schedule.component.html',
  styleUrl: './event-schedule.component.scss'
})
export class EventScheduleComponent {
  @Input() data: Conference | Forum | null = null;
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
    this.targetGroupsAr = (this.data?.summitTargetGroups ?? [])
      .map((x: any) => x?.targetGroup?.lookupAr)
      .filter(Boolean)
      .join(' + ');

    this.targetGroupsEn = (this.data?.summitTargetGroups ?? [])
      .map((x: any) => x?.targetGroup?.lookupEn)
      .filter(Boolean)
      .join(' + ');

    this.paymentMethodsAr = (this.data?.summitPaymentMethods ?? [])
      .map((x: any) => x?.paymentMethod?.lookupAr)
      .filter(Boolean)
      .join(' + ');

    this.paymentMethodsEn = (this.data?.summitPaymentMethods ?? [])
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
