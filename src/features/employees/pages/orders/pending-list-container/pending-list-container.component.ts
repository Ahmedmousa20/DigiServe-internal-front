import { Component, OnInit, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TabsModule } from 'primeng/tabs';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { VisaListComponent } from '../visa-list/visa-list.component';
import { PendingListComponent } from '../pinding-list/pending-list/pending-list.component';
import { TranslatePipe } from '@ngx-translate/core';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';

@Component({
  selector: 'app-pending-list-container',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    PageBreadcrumbComponent,
    TabsModule,
    PendingListComponent,
    VisaListComponent,
    TranslatePipe
  ],
  templateUrl: './pending-list-container.component.html',
  styleUrl: './pending-list-container.component.scss'
})
export class PendingListContainerComponent implements OnInit {
  tabValue: string = '0';
  items: MenuItem[] | undefined;

  route = inject(ActivatedRoute);

  entityTypes: any[] = [];
  services: any[] = [];
  statuses: any[] = [];
  responsibleUsers: any[] = [];
  managerUsers: any[] = [];
  generalManagerUsers: any[] = [];
  processOptions: any[] = [];

  ngOnInit() {
    this.items = [ { label: 'VISA_LIST.PENDING_LIST' }];

    const resolvedData = this.route.snapshot.data['list'];
    
    this.entityTypes = resolvedData?.entityType || [];
    let serviceOptions: any = resolvedData?.services || [];
    // visa attestation is offered to external users only, so it is hidden from the filters here
    this.services = serviceOptions?.filter(
      (item: any) =>
        item.isActive &&
        item.parentServiceId !== null &&
        item.id !== SERVICE_TYPE_ENUM.VISA_ATTESTATION
    );
    this.statuses = resolvedData?.statuses || [];
    this.responsibleUsers = resolvedData?.empUsers || [];
    this.managerUsers = resolvedData?.managerUsers || [];
    this.generalManagerUsers = resolvedData?.generalManagerUsers || [];
    this.processOptions = resolvedData?.processOptions || [];
  }
}
