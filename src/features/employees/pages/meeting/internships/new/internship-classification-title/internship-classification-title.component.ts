import { Component, inject, Input, SimpleChanges, ViewChild } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ClassificationTitle } from '../../../shared-meeting-component/order-data-shared-components/classification-title/classification-title.component';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { FileUploadComponent, FileUploadItem } from '../../../../../../../shared/file-upload';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LanguageService } from '@/services/shared/language.service';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { LookupModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { Time12hPipe } from '@/pipes/appointment-12h.pipe';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';

export interface InternshipClassificationTitle extends ClassificationTitle {
  internshipTypeNameEn: string;
  internshipTypeNameAr: string;
  organizationTechnicalVocationalInternshipDocId: string;
  professionalAccreditationNumber: string;
  issueDateGregorian: string;
  dueDateGregorian: string;
  issueDateHijri?: string;
  dueDateHijri?: string;
  issueAppointment: string;
  dueAppointment: string;
  durationDays?: number;
  levelOfMediaCoveragesSepratedByComma: string;
  participantType: LookupModel;
}

@Component({
  selector: 'app-internship-classification-title',
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    FileUploadComponent,
    Time12hPipe,
    AttachmentOneFilePreviewComponent,
  ],
  templateUrl: './internship-classification-title.component.html',
  styleUrl: './internship-classification-title.component.scss',
})
export class InternshipClassificationTitleComponent {
  @Input() internshipClassificationTitle!: InternshipClassificationTitle;
  languageService = inject(LanguageService);

  form = new FormGroup({
    attachment: new FormControl<string[]>([], { nonNullable: true }),
  });

  isEnglish(): boolean {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }

  translate(item: any, field: string) {
    return this.languageService.getLocalizedValueDynamic(item, field);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['internshipClassificationTitle']) {
      const id =
        this.internshipClassificationTitle?.organizationTechnicalVocationalInternshipDocId ?? null;
      const next = id ? [id] : [];

      const current = this.form.controls.attachment.value;
      const same = current.length === next.length && current.every((x, i) => x === next[i]);

      if (!same) {
        this.form.controls.attachment.setValue(next, { emitEvent: false });
      }
    }
  }
}
