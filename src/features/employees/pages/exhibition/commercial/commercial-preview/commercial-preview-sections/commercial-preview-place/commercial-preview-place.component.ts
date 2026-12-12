import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LocationDetailsDialogService } from '@/services/shared/location-details-dialog.service';
import { Component, EventEmitter, inject, Input, Output, ViewChild } from '@angular/core';
import { FileUploadComponent, FileUploadItem } from '../../../../../../../../shared/file-upload';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { TranslatePipe } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { AccordionModule } from 'primeng/accordion';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';

@Component({
  selector: 'app-commercial-preview-place',
  imports: [
    TranslatePipe,
    AccordionModule,
    TableModule,
    FileUploadComponent,
    CommonModule,
    AttachmentOneFilePreviewComponent,
  ],
  templateUrl: './commercial-preview-place.component.html',
  styleUrl: './commercial-preview-place.component.scss',
})
export class CommercialPreviewPlaceComponent {
  @Input() data: any | null = null;
  @Output() edit = new EventEmitter<void>();
  languageService = inject(LanguageService);
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);

  businessPlanFiles: FileUploadItem[] = [];
  bokkEventLocationFiles: FileUploadItem[] = [];
  generalEventPlanFiles: FileUploadItem[] = [];

  private readonly locationDetailsDialog = inject(LocationDetailsDialogService);

  onClick() {
    this.edit.emit();
  }

  /** معرف المقر - المواقع غير الدائمة ليس لها مقر مسجل */
  private get locationId(): number | null {
    return this.data?.locationId ?? this.data?.location?.id ?? null;
  }

  canOpenLocationDetails(): boolean {
    return !!this.locationId;
  }

  openLocationDetails(): void {
    this.locationDetailsDialog.open(this.locationId);
  }

  get locationCategoryName(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.data?.locationCategory?.nameAr
        : this.data?.locationCategory?.name) || '-'
    );
  }

  get cityName(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.data?.cityNameAr
        : this.data?.cityNameEn) || '-'
    );
  }

  get regionName(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.data?.regionNameAr
        : this.data?.regionNameEn) || '-'
    );
  }

  getPropretyArAndEnDynamic(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.data?.applicationInbox,
      this.cookieService.getUserRole() ?? []
    ) && !this.data.isLocationCategoryPermenant;
  }
}
