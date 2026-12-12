import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { MenuItem } from 'primeng/api';
@Component({
  selector: 'app-profile',
  imports: [PageBreadcrumbComponent, CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent {
  breadcrumbs: MenuItem[] | undefined;
  ngOnInit() {
    this.breadcrumbs = [{ label: 'USER_PROFILE.BREADCRUMB' }];
  }
}
