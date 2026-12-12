import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { TranslatePipe } from '@ngx-translate/core';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';

@Component({
  selector: 'app-about-us',
  imports: [PageBreadcrumbComponent, CommonModule, TranslatePipe],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.scss',
})
export class AboutUsComponent {
  breadcrumbs: MenuItem[] = [{ label: 'ABOUT_US.ABOUT_US_TITLE' }];
}
