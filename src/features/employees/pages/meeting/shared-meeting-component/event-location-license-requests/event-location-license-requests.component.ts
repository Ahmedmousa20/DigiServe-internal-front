import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-event-location-license-requests',
  imports: [
    CommonModule,
    PageBreadcrumbComponent,
    TableModule,
    DatePickerModule,
    SelectModule,
    InputTextModule
  ],
  templateUrl: './event-location-license-requests.component.html',
  styleUrl: './event-location-license-requests.component.scss'
})
export class EventLocationLicenseRequestsComponent {
  attendance: any[] = [];
  items: MenuItem[] | undefined;

  ngOnInit(): void {
    this.items = [{ label: 'طلبات الترخيص المتعلقة بموقع الفعالية' }];
    this.attendance = [{}];
  }
}
