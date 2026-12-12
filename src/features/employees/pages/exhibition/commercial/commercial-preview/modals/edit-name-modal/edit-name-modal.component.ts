import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { InputText } from 'primeng/inputtext';

@Component({
  selector: 'app-edit-name-modal',
  imports: [InputText, TranslatePipe, ReactiveFormsModule],
  templateUrl: './edit-name-modal.component.html',
  styleUrl: './edit-name-modal.component.scss',
})
export class EditNameModalComponent {
  private dialogRef = inject(MatDialogRef<EditNameModalComponent>);
  private data = inject(MAT_DIALOG_DATA) as { arName: string; enName: string; shortName: string };
  private fb = inject(FormBuilder);

  form = this.fb.group({
    arName: [this.data?.arName ?? '', [Validators.required]],
    enName: [this.data?.enName ?? '', [Validators.required]],
    shortName: [this.data?.shortName ?? '', [Validators.required]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.dialogRef.close(this.form.value);
  }

  cancel(): void {
    this.dialogRef.close(null);
  }
}
