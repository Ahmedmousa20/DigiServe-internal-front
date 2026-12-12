import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { LocationDetailsDialogService } from '@/services/shared/location-details-dialog.service';
import { Component, inject, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { AttachmentOneFilePreviewComponent } from "../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component";
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modification-location',
  imports: [TranslatePipe, AttachmentOneFilePreviewComponent, TableModule , CommonModule],
  templateUrl: './modification-location.component.html',
  styleUrl: './modification-location.component.scss',
})
export class ModificationLocationComponent {
  @Input() data: any | null = null;
  languageService = inject(LanguageService);
  cookieService = inject(CookieService);
  private readonly locationDetailsDialog = inject(LocationDetailsDialogService);

  // requests saved before temporary locations existed come without the flag, they are permanent
  get isTemporaryLocation(): boolean {
    return this.placeValue('isLocationCategoryPermenant') === false;
  }
  placeValue(key: string) {
    const place = this.data?.summitModificationPlace ?? this.data?.summitPlace;
    return place?.[key] ?? this.data?.[key];
  }

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.languageService.getArAndEnProperty(item, baseProperty);
  }
  getPropretyArAndEnDynamic(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  /** معرف المقر بعد التعديل - المواقع غير الدائمة ليس لها مقر مسجل */
  private get locationId(): number | null {
    return this.data?.location?.id ?? this.data?.locationId ?? null;
  }

  canOpenLocationDetails(): boolean {
    return !!this.locationId;
  }

  openLocationDetails(): void {
    this.locationDetailsDialog.open(this.locationId);
  }
}
