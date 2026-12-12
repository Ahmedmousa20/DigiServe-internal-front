// header.component.ts (FULL) - with TS texts translated via ngx-translate
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, DOCUMENT, NgIf } from '@angular/common';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { PrimeNG } from 'primeng/config';
import { MegaMenu } from 'primeng/megamenu';
import { MegaMenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { OverlayPanelModule } from 'primeng/overlaypanel';

import { SafeUrlPipe } from '@/pipes/SafeUrlPipe.pipe';

import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LANGUAGE_BUTTON_LABEL_ENUM } from '@/enums/language-button-label-enum';
import { LocalStorageService } from '@/services/shared/local-storage.service';
import { LOCALSTORAGE_ENUM } from '@/enums/local-storage-enum';
import { LanguageService } from '@/services/shared/language.service';
import { SharedService } from '@/services/shared.service';
import { AuthService } from '@/services/auth/auth.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { NotificationAudit, NotificationService } from '@/services/notification-service';
import { Subscription } from 'rxjs';
import { CookieService } from '@/services/shared/cookie.service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';

type UiNotification = {
  titleKey: string;
  titleParams?: Record<string, any>;
  descKey: string;
  descParams?: Record<string, any>;
};

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    NgIf,
    RouterModule,
    RouterLink,
    CommonModule,
    FormsModule,
    TranslateModule,

    MegaMenu,
    ButtonModule,
    AvatarModule,
    InputTextModule,
    OverlayPanelModule,

    SafeUrlPipe,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, OnDestroy {
  private languageService = inject(LanguageService);
  private translateService = inject(TranslateService);
  private localStorageService = inject(LocalStorageService);
  private document = inject(DOCUMENT);
  private sharedService = inject(SharedService);
  private primeNGConfig = inject(PrimeNG);
  private authService = inject(AuthService);
  private nav = inject(DynamicNavigationService);
  router = inject(Router);
  notificationService = inject(NotificationService);
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  languageEnum = LANGUAGE_ENUM;

  isArabicLang: string = 'ar';
  items: MegaMenuItem[] | undefined;

  // Notifications
  unreadNotificationCount: number = 0;
  currentProfileId?: number;

  notifications: NotificationAudit[] = [];
  private notificationSub!: Subscription;
  private unreadCountSub!: Subscription;
  private lastThreeSub!: Subscription;

  constructor() {
    const savedLang = this.localStorageService.get(LOCALSTORAGE_ENUM.LANGUAGE) || 'ar';
    this.changeLanguage(savedLang);
  }
  isAdminUser(): boolean {
    return this.permissionService.isAdminUser(this.cookieService.getUserRole() ?? []);
  }
  // Read-only is the user's only job, so they have no requests queue to work on
  hasOnlyReadOnlyRole(): boolean {
    return this.cookieService.hasOnlyReadOnlyRole();
  }
  isExtendInvoicesUser(): boolean {
    return this.cookieService.isExtendInvoicesUser();
  }
  isUpdateAccountsDataUser(): boolean {
    return this.cookieService.isUpdateAccountsDataUser();
  }
  ngOnInit() {
    this.currentProfileId = +this.authService.getCurrentUser()?.pid!;

    this.notificationService.startConnection(this.currentProfileId);
    this.notificationSub = this.notificationService.notification$.subscribe((n) => {
      if (n) this.notifications.unshift(n);
    });

    this.unreadCountSub = this.notificationService.unreadCount$.subscribe(
      (count) => (this.unreadNotificationCount = count)
    );

    this.lastThreeSub = this.notificationService.lastThree$.subscribe(
      (list) => (this.notifications = list)
    );

    this.items = [
      {
        label: 'HEADER.MAIN',
        root: true,
        url: this.nav.gotToHomeRoute(),
      },
      {
        label: 'HEADER.ABOUT_US',
        root: true,
        url: '/about-us',
      },
      {
        label: 'HEADER.Requests',
        root: true,
        url: '/pending-list-container',
      },
      {
        label: 'HEADER.CONTACT_US',
        root: true,
        url: '/contact-us',
      },
    ];

    if (
      this.isAdminUser() ||
      this.hasOnlyReadOnlyRole() ||
      this.isExtendInvoicesUser() ||
      this.isUpdateAccountsDataUser()
    ) {
      this.items = this.items.filter((item) => item.label !== 'HEADER.Requests');
    }
  }
  markAllAsRead(): void {
    this.notificationService.markAllAsRead(this.currentProfileId!);
  }
  /**
   * RouterLink helper:
   * - accepts '/route' or 'route'
   * - returns array form for routerLink
   */
  normalizeRoute(url: any): any[] {
    if (!url) return ['/'];
    if (typeof url !== 'string') return [url];

    const normalized = url.startsWith('/') ? url : `/${url}`;
    return [normalized];
  }

  getName() {
    return this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? (this.localStorageService.get(LOCALSTORAGE_ENUM.FULLNAME) ?? '')
      : (this.localStorageService.get(LOCALSTORAGE_ENUM.FULLNAME_AR) ?? '');
  }

  getLanguageButtonText() {
    let lang: string = LANGUAGE_BUTTON_LABEL_ENUM.ENGLISH;
    if (this.translateService.currentLang === LANGUAGE_ENUM.ARABIC) {
      lang = LANGUAGE_BUTTON_LABEL_ENUM.ENGLISH;
    } else {
      lang = LANGUAGE_BUTTON_LABEL_ENUM.ARABIC;
    }
    return lang;
  }

  private setDirection(lang: string) {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    this.document.documentElement.dir = dir; // sets <html dir="rtl|ltr">
    this.document.documentElement.lang = lang; // sets <html lang="ar|en">
  }

  changeLanguage(lang: string) {
    this.isArabicLang = lang;
    this.setDirection(lang);

    // Make ngx-translate actually switch too
    this.translateService.use(lang);

    this.languageService.setLanguage(lang);
    this.setdatepickerLanguage(lang);
  }

  toggleSideMenu() {
    this.sharedService.toggleSideMenu();
  }

  setdatepickerLanguage(lang: string): void {
    if (lang === 'ar') {
      this.primeNGConfig.setTranslation({
        firstDayOfWeek: 0,
        dayNames: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
        dayNamesShort: ['أحد', 'اثن', 'ثلث', 'أرب', 'خمي', 'جمع', 'سبت'],
        dayNamesMin: ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'],
        monthNames: [
          'يناير',
          'فبراير',
          'مارس',
          'أبريل',
          'مايو',
          'يونيو',
          'يوليو',
          'أغسطس',
          'سبتمبر',
          'أكتوبر',
          'نوفمبر',
          'ديسمبر',
        ],
        today: 'اليوم',
        clear: 'مسح',
        am: 'ص',
        pm: 'م',
      });
      document.documentElement.lang = 'ar';
      document.documentElement.dir = 'rtl';
    } else {
      this.primeNGConfig.setTranslation({
        firstDayOfWeek: 0,
        dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        dayNamesMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
        monthNames: [
          'January',
          'February',
          'March',
          'April',
          'May',
          'June',
          'July',
          'August',
          'September',
          'October',
          'November',
          'December',
        ],
        today: 'Today',
        clear: 'Clear',
        am: 'AM',
        pm: 'PM',
      });
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
    }
  }

  logout() {
    this.authService.logout().subscribe();
  }
  BackToHome() {
    this.router.navigate([this.nav.gotToHomeRoute()]);
  }
  getNotificationMessage(notification: NotificationAudit) {
    if (this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC)
      return `تم استلام طلب ترخيص ${notification.serviceAr}. رقم الطلب: ${notification.requestNumber}. الحالة الحالية: ${notification.statusAr}.`;
    else
      return `a request for License of ${notification.serviceEn} has been received. Request Number: ${notification.requestNumber}. Current Status: ${notification.statusEn}.`;
  }
  ngOnDestroy(): void {
    if (this.notificationSub) this.notificationSub.unsubscribe();
    if (this.unreadCountSub) this.unreadCountSub.unsubscribe();
    if (this.lastThreeSub) this.lastThreeSub.unsubscribe();
    this.notificationService.stopConnection();
  }
}
