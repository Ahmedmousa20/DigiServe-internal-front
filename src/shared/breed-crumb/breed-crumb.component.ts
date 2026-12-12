import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';

/**
 * Page header: the shared breadcrumb plus the page title.
 * The Home crumb is supplied by {@link PageBreadcrumbComponent}, so callers pass only
 * the crumbs that follow it.
 */
@Component({
  selector: 'app-breed-crumb',
  imports: [PageBreadcrumbComponent, TranslateModule],
  templateUrl: './breed-crumb.component.html',
  styleUrl: './breed-crumb.component.scss',
})
export class BreedCrumbComponent {
  @Input() breadcrumbs: MenuItem[] = [];
  @Input() title: string = '';
}
