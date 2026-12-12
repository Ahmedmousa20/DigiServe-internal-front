import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
@Component({
  selector: 'app-companies-registratiom-details',
  imports: [PageBreadcrumbComponent, AccordionModule, TableModule],

  templateUrl: './companies-registratiom-details.component.html',
  styleUrl: './companies-registratiom-details.component.scss',
})
export class CompaniesRegistratiomDetailsComponent {
  items: MenuItem[] | undefined;

  attendance: any[] = [];

  ngOnInit() {
    this.items = [{ label: 'ACCOUNT_DETAILS.REQUEST_TYPE_PRIVATE_SECTOR' }];
    this.attendance = [{}];
  }
}
