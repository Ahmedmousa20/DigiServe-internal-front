import { LanguageService } from '@/services/shared/language.service';
import { LocationDetailsDialogService } from '@/services/shared/location-details-dialog.service';
import { DatePipe } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-modification-main-request-details',
  imports: [TranslatePipe, DatePipe],
  templateUrl: './modification-main-request-details.component.html',
  styleUrl: './modification-main-request-details.component.scss',
})
export class ModificationMainRequestDetailsComponent {
  @Input() data: any | null = null;
  @Input() parentApplicationNumber: any | null = null;
  @Output() navigate = new EventEmitter<void>();

  languageService = inject(LanguageService);
  private readonly locationDetailsDialog = inject(LocationDetailsDialogService);

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.languageService.getArAndEnProperty(item, baseProperty);
  }

  navigateToParent() {
    this.navigate.emit();
  }

  /** اسم الموقع قابل للضغط فقط عندما يكون تصنيف الموقع دائم و له معرف مقر */
  canOpenLocationDetails(): boolean {
    return !!this.data?.isLocationCategoryPermenant && !!this.data?.locationId;
  }

  openLocationDetails(): void {
    if (!this.canOpenLocationDetails()) return;
    this.locationDetailsDialog.open(this.data?.locationId);
  }
}
