import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { CommonModule, NgForOf } from '@angular/common';
import { AddAccountTypePrivilegesModalComponent } from '../add-account-type-privileges-modal/add-account-type-privileges-modal.component';
import { LiveEvent } from '@/models/features/live-events/live-events';
import { LiveEventService } from '@/services/features/live-events/live-event.service';
import { LiveEventFilter } from '@/models/features/live-events/live-events-filter';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterModule } from '@angular/router';
import { ServiceEntityTypeService } from '@/services/serviceEntityType.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EntityTypeService } from '@/services/setting/entity-type.service';
import { DIALOG_ENUM } from '@/enums/dialog-enum';

@Component({
  selector: 'app-accounts-types-privileges-list',
  imports: [PageBreadcrumbComponent, TranslatePipe, RouterModule, NgForOf, CommonModule],
  templateUrl: './accounts-types-privileges-list.component.html',
  styleUrl: './accounts-types-privileges-list.component.scss',
})
export class AccountsTypesPrivilegesListComponent extends BaseListComponent<
  LiveEvent,
  any, // No dialog for now, replace if needed
  LiveEventService,
  LiveEventFilter
> {
  entityTypeService = inject(EntityTypeService);
  serviceEntityTypeService = inject(ServiceEntityTypeService);
  override get filterModel(): LiveEventFilter {
    throw new Error('Method not implemented.');
  }
  override set filterModel(val: LiveEventFilter) {
    throw new Error('Method not implemented.');
  }
  override get service(): LiveEventService {
    throw new Error('Method not implemented.');
  }
  override initListComponent(): void {}
  protected override getBreadcrumbKeys(): {
    labelKey: string;
    icon?: string;
    routerLink?: string;
  }[] {
    throw new Error('Method not implemented.');
  }
  EntityTypes: Array<any> | null = null;
  serviceCounts: { [key: number]: number } = {};

  GetEntityTypes() {
    this.entityTypeService.load().subscribe({
      next: (response) => {
        this.EntityTypes = response;
        console.log('Entity Types:', this.EntityTypes);
        // Load service counts for each entity type
        if (this.EntityTypes) {
          this.EntityTypes.forEach((type: any) => {
            if (type.id) {
              this.GetServicesByEntityType(type.id);
            }
          });
        }
      },
      error: (err) => console.error('Error fetching entity types:', err),
    });
  }

  GetServicesByEntityType(entityTypeId: number) {
    this.serviceEntityTypeService.getServicesByEntityType(entityTypeId).subscribe({
      next: (response) => {
        console.log(`Services for Entity Type ${entityTypeId}:`, response);
        if (response && response.data && Array.isArray(response.data)) {
          this.serviceCounts[entityTypeId] = response.data.length;
        } else {
          this.serviceCounts[entityTypeId] = 0;
        }
      },
      error: (err) => {
        console.error(`Error fetching services for entity type ${entityTypeId}:`, err);
        this.serviceCounts[entityTypeId] = 0;
      },
    });
  }

  protected override mapModelToExcelRow(model: LiveEvent, index: number): { [key: string]: any } {
    throw new Error('Method not implemented.');
  }
  // breadcrumbs: MenuItem[] | undefined;
  dialog = inject(MatDialog);
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };

  private buildBreadcrumbs() {
    this.breadcrumbs = [{ label: 'PRIVILEGE.ACCOUNT_TYPES_AND_PERMISSIONS' }];
  }

  override ngOnInit() {
    this.GetEntityTypes();
    this.buildBreadcrumbs();
  }
  override openDialog(model: any): void {
    // pass the static primary key to the modal via dialog data
    const dialogRef = this.dialog.open(AddAccountTypePrivilegesModalComponent as any, {
      ...this.dialogSize,
      data: { model },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result == DIALOG_ENUM.OK) {
        this.GetEntityTypes();
      }
    });
  }
}
