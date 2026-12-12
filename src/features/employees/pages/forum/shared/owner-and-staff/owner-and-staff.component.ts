import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { Conference } from '@/models/features/summit/conference/conference';
import { LanguageService } from '@/services/shared/language.service';
import { Component, inject, Input, ViewChild } from '@angular/core';
import { FileUploadComponent, FileUploadItem } from '../../../../../../shared/file-upload';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { AttachmentOneFilePreviewComponent } from '../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { Forum } from '@/models/features/summit/forum/forum';

@Component({
  selector: 'app-owner-and-staff',
  imports: [TranslatePipe, AccordionModule, TableModule, AttachmentOneFilePreviewComponent, CommonModule],
  templateUrl: './owner-and-staff.component.html',
  styleUrl: './owner-and-staff.component.scss'
})
export class OwnerAndStaffComponent {
  @Input() data: Conference | Forum | null = null;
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
