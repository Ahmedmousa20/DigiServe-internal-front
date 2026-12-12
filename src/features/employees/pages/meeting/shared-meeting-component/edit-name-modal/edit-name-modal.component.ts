import { Component, Inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { DatePickerModule } from 'primeng/datepicker';
import { InputText } from 'primeng/inputtext';
export interface EditEventNamePayload {
  nameAr: string;
  nameEn: string;
  shortName: string;
}

@Component({
  selector: 'app-edit-name-modal',
  standalone: true,
  imports: [ReactiveFormsModule, DatePickerModule, InputText, TranslatePipe],
  templateUrl: './edit-name-modal.component.html',
  styleUrl: './edit-name-modal.component.scss',
})
export class EditNameModalComponent {
  // reactive form
  form = this.fb.group({
    nameAr: ['', [Validators.required]],
    nameEn: ['', [Validators.required]],
    shortName: [''],
  });

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EditNameModalComponent, EditEventNamePayload | null>,
    @Inject(MAT_DIALOG_DATA) public data: EditEventNamePayload
  ) {
    // هنا بنحط القيم القديمة في الانبوتس
    this.form.patchValue({
      nameAr: data?.nameAr ?? '',
      nameEn: data?.nameEn ?? '',
      shortName: data?.shortName ?? '',
    });
  }

  close(): void {
    this.dialogRef.close(null);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: EditEventNamePayload = {
      nameAr: this.form.value.nameAr!,
      nameEn: this.form.value.nameEn!,
      shortName: this.form.value.shortName!,
    };

    this.dialogRef.close(payload);
  }
}
