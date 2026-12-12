import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { SplitButton } from 'primeng/splitbutton';
import { MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-workshop-order-details',
  imports: [PageBreadcrumbComponent, AccordionModule, TableModule, SplitButton],
  templateUrl: './workshop-order-details.component.html',
  styleUrl: './workshop-order-details.component.scss',
})
export class WorkshopOrderDetailsComponent {
  items: MenuItem[] | undefined;
  dialog = inject(MatDialog);
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };

  attendance: any[] = [];
  actions: MenuItem[] | undefined;

  ngOnInit() {
    this.actions = [
      {
        label: 'تحميل ',
        styleClass: 'menu-right pdf-option',
      },
      {
        label: 'تعديل الطلب',
        styleClass: 'menu-right',
      },
      {
        label: 'طلب تصديق تأشيرة',
        styleClass: 'menu-right',
      },
      {
        label: 'ارسال تقييم ذاتي',
        styleClass: 'menu-left',
      },
      {
        label: 'الغاء الطلب',
        styleClass: 'menu-left',
        // command: () => this.openDialog(),
      },
      {
        label: 'نسخ الطلب',
        styleClass: 'menu-left',
      },
    ];
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.attendance = [{}];
  }
  // openDialog(): void {
  //   const dialogRef = this.dialog.open(CancerOrderModalComponent as any, this.dialogSize);

  //   dialogRef.afterClosed().subscribe();
  // }
}
