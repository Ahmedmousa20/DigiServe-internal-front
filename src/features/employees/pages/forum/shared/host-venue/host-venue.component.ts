import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TableModule } from 'primeng/table';
import { FileUploadItem } from '../../../../../../shared/file-upload';
import { Conference } from '@/models/features/summit/conference/conference';
import { TranslatePipe } from '@ngx-translate/core';
import { AttachmentOneFilePreviewComponent } from '../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { CommonModule } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { Forum } from '@/models/features/summit/forum/forum';

@Component({
  selector: 'app-host-venue',
  imports: [
    TranslatePipe,
    TableModule,
    AttachmentOneFilePreviewComponent,
    CommonModule,
    AccordionModule
  ],
  templateUrl: './host-venue.component.html',
  styleUrl: './host-venue.component.scss'
})
export class HostVenueComponent {
  @Input() data: Conference | Forum | null = null;
  @Output() edit = new EventEmitter<void>();
  languageService = inject(LanguageService);
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);

  businessPlanFiles: FileUploadItem[] = [];
  bokkEventLocationFiles: FileUploadItem[] = [];
  generalEventPlanFiles: FileUploadItem[] = [];
  attendance: any[] = [];

  ngOnInit() {
    this.attendance = [{}];
  }
  onClick() {
    this.edit.emit();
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
  isCurrentLanguageArabic() {
    return this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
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
    ) && !this.data?.isLocationCategoryPermenant;
  }
}
