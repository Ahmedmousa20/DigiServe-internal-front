import { LocationDetailsModalComponent } from '@/features/employees/pages/meeting/shared-meeting-component/order-data-shared-components/host-venue/modals/location-details-modal/location-details-modal.component';
import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

/**
 * فتح نافذة تفاصيل الموقع - بيانات المقر و سجل الطلبات الخاصة به
 * تُستخدم من شاشات المعاينة و التعديل في كل الخدمات
 */
@Injectable({
  providedIn: 'root',
})
export class LocationDetailsDialogService {
  private readonly dialog = inject(MatDialog);

  private readonly dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };

  /** لا تُفتح النافذة إلا إذا كان للموقع معرف - المواقع غير الدائمة ليس لها سجل مقر */
  canOpen(locationId?: number | null): boolean {
    return !!locationId;
  }

  open(locationId?: number | null): void {
    if (!this.canOpen(locationId)) return;

    this.dialog.open(LocationDetailsModalComponent, {
      ...this.dialogSize,
      data: locationId,
    });
  }
}
