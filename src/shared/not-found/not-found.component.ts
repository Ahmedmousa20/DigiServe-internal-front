import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-not-found',
  imports: [TranslatePipe],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export class NotFoundComponent {
  nav = inject(DynamicNavigationService);
  constructor(private router: Router) {}
  BackToHome() {
    if (this.nav.gotToHomeRoute() == '404') this.router.navigate(['/']);
    else this.router.navigate([this.nav.gotToHomeRoute()]);
  }
}
