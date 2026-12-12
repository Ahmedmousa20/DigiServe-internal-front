import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  imports: [],
  templateUrl: './forbidden.component.html',
  styleUrl: './forbidden.component.scss',
})
export class ForbiddenComponent {
  router = inject(Router);
  nav = inject(DynamicNavigationService);

  gotToHomeRoute() {
    this.router.navigate([this.nav.gotToHomeRoute()]);
  }
}
