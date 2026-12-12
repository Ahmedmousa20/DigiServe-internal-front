import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { Select } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
@Component({
  selector: 'app-customer-service-order',
  imports: [PageBreadcrumbComponent, Select, TextareaModule],
  templateUrl: './customer-service-order.component.html',
  styleUrl: './customer-service-order.component.scss',
})
export class CustomerServiceOrderComponent {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [{ label: 'CONTACT_US.PAGE_TITLE' }];
  }
}
