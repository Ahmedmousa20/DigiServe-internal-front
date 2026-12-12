import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
export interface ClassificationTitle {
  ClassificationTypeEn: string;
  ClassificationTypeAr: string;
  GroupNameAr: string;
  GroupNameEn: string;
  CategoryNameAr: string;
  CategoryNameEn: string;
  economicSectionEn: string;
  economicSectionAr: string;
  participantTypeNameEn: string;
  descriptionEn: string;
  descriptionAr: string;
  localAttendeesNumber: number;
  internationalAttendeesNumber: number;
  participantTypeNameAr: string | null;
}
@Component({
  selector: 'app-classification-title',
  imports: [CommonModule, TranslateModule],
  templateUrl: './classification-title.component.html',
  styleUrl: './classification-title.component.scss'
})
export class ClassificationTitleComponent {
  @Input() ClassificationTitle!: ClassificationTitle
  languageService = inject(LanguageService);

  isEnglish(): boolean {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }
}
