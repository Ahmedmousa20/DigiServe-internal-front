import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LanguageService } from '@/services/shared/language.service';
import { EmptyDashPipe, isEmptyValue } from '@/pipes/empty-dash.pipe';
import { Component, inject, Input } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-speakers-data',
  imports: [TableModule, TabsModule, TranslatePipe, EmptyDashPipe],
  templateUrl: './speakers-data.component.html',
  styleUrl: './speakers-data.component.scss',
})
export class SpeakersDataComponent {
  attendance: any[] = [];
  @Input() data: any | null = null;
  languageService = inject(LanguageService);
  translateService = inject(TranslateService);

  // Match the approved speakers workbook in both the table and Excel export.
  readonly speakerColumns = [
    { field: 'firstName', label: 'REQUEST_DEATAILS.FIRST_NAME' },
    { field: 'secondName', label: 'REQUEST_DEATAILS.SECOND_NAME' },
    { field: 'thirdName', label: 'REQUEST_DEATAILS.THIRD_NAME' },
    { field: 'lastName', label: 'REQUEST_DEATAILS.LAST_NAME' },
    { field: 'nationality', label: 'REQUEST_DEATAILS.NATIONALITY' },
    { field: 'documentNumber', label: 'REQUEST_DEATAILS.SPEAKER_ID_OR_IQAMA_NUMBER' },
    { field: 'documentType', label: 'REQUEST_DEATAILS.SPEAKER_CARD_TYPE' },
    { field: 'dateOfBirthHijri', label: 'REQUEST_DEATAILS.SPEAKER_DATE_OF_BIRTH_HIJRI' },
    { field: 'gender', label: 'REQUEST_DEATAILS.SPEAKER_GENDER' },
    { field: 'academicQualifications', label: 'REQUEST_DEATAILS.SPEAKER_ACADEMIC_QUALIFICATIONS' },
    { field: 'workplace', label: 'REQUEST_DEATAILS.SPEAKER_WORKPLACE' },
    { field: 'jobTitle', label: 'REQUEST_DEATAILS.SPEAKER_JOB_TITLE' },
    { field: 'phoneNumber', label: 'REQUEST_DEATAILS.SPEAKER_PHONE_NUMBER' },
    { field: 'mobileNumber', label: 'REQUEST_DEATAILS.SPEAKER_MOBILE_NUMBER' },
    { field: 'countryCode', label: 'REQUEST_DEATAILS.COUNTRY_CODE' },
    { field: 'countryOfResidence', label: 'REQUEST_DEATAILS.COUNTRY_OF_RESIDENCE' },
    { field: 'region', label: 'REQUEST_DEATAILS.SPEAKER_REGION' },
    { field: 'city', label: 'REQUEST_DEATAILS.SPEAKER_CITY' },
    { field: 'district', label: 'REQUEST_DEATAILS.SPEAKER_DISTRICT' },
    { field: 'street', label: 'REQUEST_DEATAILS.SPEAKER_STREET' },
    { field: 'buildingNumber', label: 'REQUEST_DEATAILS.SPEAKER_BUILDING_NUMBER' },
    { field: 'postalCode', label: 'REQUEST_DEATAILS.SPEAKER_POSTAL_CODE' },
    { field: 'additionalNumber', label: 'REQUEST_DEATAILS.SPEAKER_ADDITIONAL_NUMBER' },
    { field: 'notes', label: 'REQUEST_DEATAILS.SPEAKER_NOTES' },
    { field: 'email', label: 'REQUEST_DEATAILS.SPEAKER_EMAIL' },
    { field: 'twitter', label: 'REQUEST_DEATAILS.SPEAKER_TWITTER' },
    { field: 'facebook', label: 'REQUEST_DEATAILS.SPEAKER_FACEBOOK' },
    { field: 'otherSocialMedia', label: 'REQUEST_DEATAILS.SPEAKER_OTHER_SOCIAL_MEDIA' },
  ];
  readonly speakerNameColumns = this.speakerColumns.slice(0, 4);
  readonly speakerDetailColumns = this.speakerColumns.slice(4);

  ngOnInit() {
    this.attendance = [{}];
  }

  getPropretyArAndEnDynamic(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  hasSeparateNames(speaker: any): boolean {
    return [speaker?.firstName, speaker?.secondName, speaker?.thirdName, speaker?.lastName].some(
      (name) => typeof name === 'string' && name.trim().length > 0
    );
  }

  exportExcel(): void {
    if (!this.data?.summitExternalSpeaker || this.data.summitExternalSpeaker.length === 0) {
      return;
    }

    const transformedData = this.data.summitExternalSpeaker.map((item: any) =>
      Object.fromEntries(
        this.speakerColumns.map(({ field, label }) => {
          const value =
            field === 'firstName' && !this.hasSeparateNames(item) ? item.fullName : item[field];
          return [this.translateService.instant(label), isEmptyValue(value) ? '-' : value];
        })
      )
    );

    const isRTL = this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;
    const ws = XLSX.utils.json_to_sheet(transformedData);
    // Keep legacy full names intact across the four name columns, as in the table.
    ws['!merges'] = this.data.summitExternalSpeaker.flatMap((item: any, index: number) =>
      !this.hasSeparateNames(item) && item.fullName?.trim()
        ? [{ s: { r: index + 1, c: 0 }, e: { r: index + 1, c: 3 } }]
        : []
    );
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    wb.Workbook = { Views: [{ RTL: isRTL }] };
    XLSX.utils.book_append_sheet(wb, ws, 'External Speakers');
    XLSX.writeFile(wb, 'ExternalSpeakers.xlsx');
  }
}
