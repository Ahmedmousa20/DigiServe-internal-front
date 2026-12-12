import { Component, inject, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';

/**
 * Page-header breadcrumb matching the Figma design: `Home > ... > Current page`.
 *
 * - The Home crumb is always prepended, rendered as text (no icon) and links to the
 *   current user's home page (officer/admin home).
 * - Labels are passed through the `translate` pipe, so they can be i18n keys or plain text
 *   and they re-render on language change.
 * - Any crumb with a `routerLink` is rendered as a link; the rest as plain text.
 */
@Component({
  selector: 'app-page-breadcrumb',
  imports: [BreadcrumbModule, RouterLink, TranslatePipe],
  templateUrl: './page-breadcrumb.component.html',
  // PrimeNG puts the item color on `.p-breadcrumb-item-link`, so the crumb for the current
  // page — which is not a link — has to pick the same token up on its own.
  styles: `
    .p-breadcrumb-item-label.current-page {
      color: var(--p-breadcrumb-item-color);
    }
  `,
})
export class PageBreadcrumbComponent {
  private readonly nav = inject(DynamicNavigationService);

  private readonly homeItem: MenuItem = {
    label: 'COMMON.HOME',
    routerLink: this.resolveHomeRoute(),
  };

  model: MenuItem[] = [this.homeItem];

  /** Crumbs displayed after the Home crumb. */
  @Input() set items(value: MenuItem[] | null | undefined) {
    this.model = [this.homeItem, ...(value ?? [])];
  }

  private resolveHomeRoute(): string {
    const homeRoute = this.nav.gotToHomeRoute();
    return homeRoute === '404' ? '/login' : '/' + homeRoute;
  }
}
