import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-customer-service-details',
  imports: [PageBreadcrumbComponent, AccordionModule, TableModule],
  templateUrl: './customer-service-details.component.html',
  styleUrl: './customer-service-details.component.scss',
})
export class CustomerServiceDetailsComponent {
  items: MenuItem[] | undefined;

  attendance: any[] = [];

  ngOnInit() {
    this.items = [{ label: 'CONTACT_US.PAGE_TITLE' }];
    this.attendance = [{}];
  }
}
