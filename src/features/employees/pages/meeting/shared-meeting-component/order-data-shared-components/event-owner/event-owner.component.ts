import { startWith } from 'rxjs';
import { Component, Input, OnChanges, SimpleChanges, ViewChild, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

import { FileUploadComponent } from './../../../../../../../shared/file-upload/file-upload.component';
import { MeetingRequestOwnerDataModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { userProfile } from '@/models/features/Login/Profile';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { FileUploadItem } from '../../../../../../../shared/file-upload';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';

@Component({
  selector: 'app-event-owner',
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    FileUploadComponent,
    AttachmentOneFilePreviewComponent,
  ],
  templateUrl: './event-owner.component.html',
  styleUrl: './event-owner.component.scss',
})
export class EventOwnerComponent implements OnChanges {
  @Input() owner!: MeetingRequestOwnerDataModel;
  @Input() creationUser!: userProfile;
  @ViewChild('attachmentUploader') attachmentUploader!: FileUploadComponent;
  attachmentFile: FileUploadItem[] = [];
  languageService = inject(LanguageService);

  form = new FormGroup({
    attachment: new FormControl<string[]>([], { nonNullable: true }),
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['owner']) {
      const url = this.owner?.attachmentUrl;
      const urls = url ? [url] : [];
      this.form.get('attachment')!.setValue(urls);
    }
  }


  isEnglish(): boolean {
    return this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
  }

  translate(item: any, field: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, field);
  }
}
