import { AvatarModule } from 'primeng/avatar';
import { MegaMenu } from 'primeng/megamenu';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LOCALSTORAGE_ENUM } from '@/enums/local-storage-enum';
import { LanguageService } from '@/services/shared/language.service';
import { LocalStorageService } from '@/services/shared/local-storage.service';
import { CommonModule, DOCUMENT, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { SafeUrlPipe } from '@/pipes/SafeUrlPipe.pipe';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MegaMenuItem } from 'primeng/api';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';

@Component({
  selector: 'app-auth-header',
  imports: [
    NgIf,
    MegaMenu,
    ButtonModule,
    CommonModule,
    AvatarModule,
    SafeUrlPipe,

    InputTextModule,
    FormsModule,

    TranslateModule,
    CommonModule,
    RouterLink,
  ],
  templateUrl: './auth-header.component.html',
  styleUrl: './auth-header.component.scss',
})
export class AuthHeaderComponent {
  languageService = inject(LanguageService);
  translateService = inject(TranslateService);
  localStorageService = inject(LocalStorageService);
  private router = inject(Router);
  private nav = inject(DynamicNavigationService);
  declare currentLanguage: string;
  languageEnum = LANGUAGE_ENUM;
  private document = inject(DOCUMENT);
  isArabicLang: string = 'ar';
  constructor() {
    const savedLang = this.localStorageService.get(LOCALSTORAGE_ENUM.LANGUAGE) || 'ar';
    this.changeLanguage(savedLang);
  }

  private setDirection(lang: string) {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    this.document.documentElement.dir = dir; // sets <html dir="rtl|ltr">
    this.document.documentElement.lang = lang; // sets <html lang="ar|en">
  }

  changeLanguage(lang: string) {
    this.isArabicLang = lang;
    this.setDirection(lang);
    this.languageService.setLanguage(lang);
  }

  BackToHome() {
    const homeRoute = this.nav.gotToHomeRoute();
    this.router.navigate([homeRoute === '404' ? '/login' : homeRoute]);
  }
  items: MegaMenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'HEADER.ABOUT_US',
        root: true,
        url: '/about-us',
      },
    ];
  }
}
