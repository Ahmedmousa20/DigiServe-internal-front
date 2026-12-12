import { Component, inject, OnInit } from '@angular/core';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { COOKIE_ENUM } from '@/enums/cookie-enum';
import { CookieService } from '@/services/shared/cookie.service';
import { AuthService } from '@/services/auth/auth.service';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-base-app',
  imports: [],
  templateUrl: './base-app.component.html',
  styleUrl: './base-app.component.scss',
})
export class BaseAppComponent implements OnInit {
  declare direction: string;
  private languageService = inject(LanguageService);
  private cookieService = inject(CookieService);
  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit() {
    this.setLoggedInUser();
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  scrollToTopPage() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  setLoggedInUser() {
    const userDataCookie = this.cookieService.getCookie(COOKIE_ENUM.USER_DATA);
    userDataCookie && this.authService.setUser(userDataCookie);
  }
}
