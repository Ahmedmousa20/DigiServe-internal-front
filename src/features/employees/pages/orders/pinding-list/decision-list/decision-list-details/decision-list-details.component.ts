import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
@Component({
  selector: 'app-decision-list-details',
  imports: [PageBreadcrumbComponent, AccordionModule, TableModule],

  templateUrl: './decision-list-details.component.html',
  styleUrl: './decision-list-details.component.scss',
})
export class DecisionListDetailsComponent {
  items: MenuItem[] | undefined;

  attendance: any[] = [];

  ngOnInit() {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.attendance = [{}];
  }
}
