import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { ActionsComponent } from '../shared/actions/actions.component';
import { DetailsComponent } from '../shared/details/details.component';
import { RequestDetailsHeaderComponent } from '../shared/page-header/request-details-header/request-details-header.component';
import { AcountDetailsHeaderComponent } from '../shared/page-header/acount-details-header/acount-details-header.component';
@Component({
  selector: 'app-governmental-registratiom-details',
  imports: [PageBreadcrumbComponent, ActionsComponent, DetailsComponent, RequestDetailsHeaderComponent, AcountDetailsHeaderComponent],
  templateUrl: './governmental-registratiom-details.component.html',
  styleUrl: './governmental-registratiom-details.component.scss',
})
export class GovernmentalRegistratiomDetailsComponent {
  items: MenuItem[] | undefined;

  attendance: any[] = [];

  ngOnInit() {
    this.items = [{ label: 'حساب جهات الحكومية' }];
    this.attendance = [{}];
  }
}
