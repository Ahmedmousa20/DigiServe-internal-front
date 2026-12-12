import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { MatDialog } from '@angular/material/dialog';
import { SelectModule } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import { TabsModule } from 'primeng/tabs';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { EditEventDateComponent } from '../../../../exhibition/introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { EditEventNameComponent } from '../training-request-modals/edit-event-name/edit-event-name.component';

@Component({
  selector: 'app-training-request-details',
  imports: [PageBreadcrumbComponent, AccordionModule, TableModule, SelectModule, Textarea, TabsModule, DatePickerModule, InputTextModule],
  templateUrl: './training-request-details.component.html',
  styleUrl: './training-request-details.component.scss'
})
export class TrainingRequestDetailsComponent {
  tabValue: string = '0';
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  dialog = inject(MatDialog);
  items: MenuItem[] | undefined;

  attendance: any[] = [];

  ngOnInit() {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.attendance = [{}];
  }
  changeDateDialog(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { serviceTypeId: SERVICE_TYPE_ENUM.INTERNSHIP },
    });
    dialogRef.afterClosed().subscribe();
  }
  changeNameDialog(): void {
    const dialogRef = this.dialog.open(EditEventNameComponent as any, this.dialogSize);
    dialogRef.afterClosed().subscribe();
  }
}
