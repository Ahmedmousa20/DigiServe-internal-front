import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TranslateModule } from '@ngx-translate/core';
import { InformativeModification } from '@/models/features/exhibition/informative-modification/informative-modifiction';
import { InformativeModificationService } from '@/services/features/exhibition/informative-modification/informative-modification.service';

@Component({
  selector: 'app-edit-name-modal',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, InputTextModule, TranslateModule],
  templateUrl: './edit-informative-name-modal.component.html',
  styleUrls: ['./edit-name-modal.component.scss'],
})
export class EditInformativeNameModalComponent {
  private dialogRef = inject(MatDialogRef<EditInformativeNameModalComponent>);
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
