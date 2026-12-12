import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LanguageService } from '@/services/shared/language.service';
import { GlobalFileUploadService } from '@/services/shared/file-upload.service';
import { ToastService } from '@/services/shared/toast-service.service';
import { FileUploadConfig } from '@/constants/file-upload.url';
import { TranslatePipe } from '@ngx-translate/core';
import { Select } from 'primeng/select';
import { RegionService } from '@/services/lookups/region.service';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';

type FileUploadModel = {
  name: string;
  mimeType: string;
  stream: string;
};

@Component({
  selector: 'app-edit-location-modal',
  imports: [ReactiveFormsModule, TextareaModule, InputText, TranslatePipe, Select],
  templateUrl: './edit-location-modal.component.html',
  styleUrl: './edit-location-modal.component.scss',
})
export class EditLocationModalComponent {
  //#region Variables
  private dialogRef = inject(MatDialogRef<EditLocationModalComponent>);
  private dialogData = inject(MAT_DIALOG_DATA);
  serviceData = this.dialogData.serviceData;
  regions = this.dialogData.regions;
  cities: Lookup[] = [];

  workplanFileName = '';
  bokkEventLocationFileName = '';
  generalEventPlanFileName = '';
  StoredId: any;
  //#endregion

  //#region injects
  languageService = inject(LanguageService);
  globalFileUploadService = inject(GlobalFileUploadService);
  lookupService = inject(RegionService);
  toastr = inject(ToastService);
  private fb = inject(FormBuilder);
  //#endregion

  //#region form
  form = this.fb.group({
    fkCityId: [this.serviceData?.fkCityId ?? '', [Validators.required]],
    fkRegionId: [this.serviceData?.fkRegionId ?? '', [Validators.required]],
    neighborhood: [this.serviceData?.neighborhood ?? '', [Validators.required]],
    street: [this.serviceData?.street ?? '', [Validators.required]],
    locationDescription: [this.serviceData?.locationDescription ?? ''],
    locationLink: [this.serviceData?.locationLink ?? '', [Validators.required]],
    workplanDocId: [this.serviceData?.workplanDocId ?? null],
    bokkEventLocationDocId: [this.serviceData?.bokkEventLocationDocId ?? null],
    generalEventPlanDocId: [this.serviceData?.generalEventPlanDocId ?? null],
  });
  //#endregion

  ngOnInit(): void {
    if (this.serviceData?.fkRegionId) this.getCities(this.serviceData?.fkRegionId);

    this.workplanFileName = this.serviceData?.workplanDocId;
    this.bokkEventLocationFileName = this.serviceData?.bokkEventLocationDocId;
    this.generalEventPlanFileName = this.serviceData?.generalEventPlanDocId;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.dialogRef.close({
      data: { ...this.serviceData, ...this.form.value },
    });
  }

  cancel(): void {
    this.dialogRef.close(null);
  }

  //#region File Upload

  UploadImageBase(
    event: any,
    formControlName: string,
    fileNumber: 1 | 2 = 1,
    validateType?: 'image' | 'video' | 'doc' | 'image+pdf'
  ) {
    const file: File = event.target.files?.[0];
    if (!file) return;

    if (validateType) {
      const allowedTypes: Record<string, string[]> = {
        image: ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp'],
        video: ['video/mp4', 'video/avi', 'video/mkv', 'video/webm'],
        doc: [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ],
        'image+pdf': [
          'image/jpeg',
          'image/png',
          'image/jpg',
          'image/gif',
          'image/webp',
          'application/pdf',
        ],
      };

      if (!allowedTypes[validateType].includes(file.type)) {
        this.showUploadFileErrorAlert(validateType);
        this.resetFileUploader(event);
        return;
      }
    }

    const reader = new FileReader();

    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1];

      // 2) validate by size (from base64)
      const sizeInMB = (base64String.length * (3 / 4)) / (1024 * 1024);
      if (sizeInMB > FileUploadConfig.MAX_FILE_SIZE) {
        this.toastr.show(
          'error',
          this.isEnglish() ? 'File too large' : 'حجم الملف أكبر من المسموح',
          this.isEnglish() ? 'Upload failed' : 'فشل الرفع'
        );
        this.resetFileUploader(event);
        return;
      }

      const model: FileUploadModel = {
        name: file.name,
        mimeType: file.type,
        stream: base64String,
      };

      const upload$ = this.globalFileUploadService.uploadFile(model);
      if (upload$) {
        upload$.subscribe({
          next: (res: any) => {
            const fileId = res?.FileID ?? res?.fileId ?? res?.id;
            this.StoredId = fileId;

            this.form.get(formControlName)?.setValue(fileId);
            this.form.get(formControlName)?.markAsDirty();
            this.form.get(formControlName)?.markAsTouched();

            // set file name per control
            this.setFileNameByControl(formControlName, file.name);

            const isEn = this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
            this.toastr.show(
              'success',
              isEn ? 'File Uploaded successfully' : 'تم رفع الملف بنجاح',
              isEn ? 'Upload complete' : 'اكتمل الرفع'
            );
          },
          error: () => {
            const isEn = this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
            this.toastr.show(
              'error',
              isEn ? 'File Upload Failed' : 'فشل رفع الملف',
              isEn ? 'Upload failed' : 'فشل الرفع'
            );
          },
        });
      }
    };

    reader.readAsDataURL(file);
    this.resetFileUploader(event);
  }

  private setFileNameByControl(controlName: string, fileName: string) {
    if (controlName === 'workplanDocId') this.workplanFileName = fileName;
    if (controlName === 'bokkEventLocationDocId') this.bokkEventLocationFileName = fileName;
    if (controlName === 'generalEventPlanDocId') this.generalEventPlanFileName = fileName;
  }

  private resetFileUploader(event: any) {
    if (event?.target) event.target.value = '';
  }

  private showUploadFileErrorAlert(validateType: string) {
    this.toastr.show(
      'error',
      this.isEnglish()
        ? `Invalid file type. Only ${validateType} allowed`
        : `نوع الملف غير مسموح. المسموح ${validateType}`,
      this.isEnglish() ? 'Upload failed' : 'فشل الرفع'
    );
  }

  //#endregion

  onRegionChange(event: any) {
    const regionId = event?.value;
    this.getCities(regionId);
  }

  getCities(id: number) {
    return this.lookupService.getSubLookupByLookupId(id).subscribe({
      next: (res) => {
        this.cities = res;
      },
    });
  }

  //#region helpers
  isEnglish(): boolean {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }

  getLookupName() {
    return this.isEnglish() ? 'lookupEn' : 'lookupAr';
  }

  getSubLookupName() {
    return this.isEnglish() ? 'subLookupEn' : 'subLookupAr';
  }

  //#endregion
}
