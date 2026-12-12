import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject, Input, ViewChild } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { FileUploadComponent, FileUploadItem } from '../../../../../../../shared/file-upload';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';

@Component({
  selector: 'app-event-manager',
  imports: [TranslatePipe, AccordionModule, TableModule, AttachmentOneFilePreviewComponent, CommonModule],
  templateUrl: './event-manager.component.html',
  styleUrl: './event-manager.component.scss',
})
export class EventManagerComponent {
  @Input() data: any | null = null;
  languageService = inject(LanguageService);
  @ViewChild('Uploader') uploader!: FileUploadComponent;
  files: FileUploadItem[] = [];

  get managerName(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.data?.eventManager?.fullNameAr
        : this.data?.eventManager?.fullNameEn) || '-'
    );
  }

  getLookupName(lookup: any): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? lookup?.lookupAr
        : lookup?.lookupEn) || '-'
    );
  }

  get getGenderName() {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.data?.eventManager?.gander?.nameAr
        : this.data?.eventManager?.gander?.name) || '-'
    );
  }
}
