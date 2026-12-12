import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notifications',
  imports: [CommonModule, PageBreadcrumbComponent, AccordionModule, TableModule, TranslateModule],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.scss'
})
export class NotificationsComponent {
  items: MenuItem[] | undefined;

  notifications = [
    {
      title: 'تم إرسال طلب الترخيص لورشة عمل برقم Wrkshp-25-05-342 بنجاح',
      description: 'تم استلام طلب ترخيص ورشة عمل بنجاح, رقم الطلب هو (Wrkshp-25-05-342), و هو الآن قيد الدراسة, يمكنك متابعة حالته من خلال لوحة الطلبات.',
      time: 'ص 08:00 - 12/12/2024'
    },
    {
      title: 'تم تحديث حالة طلب الترخيص لورشة عمل برقم Wrkshp-25-05-342',
      description: 'تم تحديث حالة طلب ترخيص ورشة عمل بنجاح, رقم الطلب هو (Wrkshp-25-05-342), و هو الآن بانتظار استكمال المتطلبات, يمكنك متابعة حالته من خلال لوحة الطلبات.',
      time: 'ص 08:00 - 12/12/2024'
    },
    {
      title: 'تم تحديث حالة طلب الترخيص لورشة عمل برقم Wrkshp-25-05-342',
      description: 'الطلب الآن بانتظار إرفاق وثيقة الدفاع المدني والسلامة, يرجى إرفاق وثيقة الدفاع المدني والسلامة, الآن سوف يتم تطبيق الحساب.',
      time: 'ص 08:00 - 12/12/2024'
    },
    {
      title: 'تقرير ما بعد النهائية لطلب الترخيص لورشة عمل برقم Wrkshp-25-05-342',
      description: 'الطلب الآن بانتظار تقرير ما بعد النهائية, يرجى إرسال التقرير ما سوف يتم تطبيق الحساب.',
      time: 'ص 08:00 - 12/12/2024'
    }
  ];

  ngOnInit() {
    this.items = [{ label: 'HEADER.NOTIFICATIONS' }];
  }
}
