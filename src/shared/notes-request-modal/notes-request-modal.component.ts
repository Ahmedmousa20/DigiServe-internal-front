import { TextareaModule } from 'primeng/textarea';
import { Component, inject, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ValidationMessagesComponent } from '../validation-message/validation-message.component';

@Component({
  selector: 'app-notes-request-modal',
  imports: [TextareaModule, ValidationMessagesComponent, TranslateModule, FormsModule, ReactiveFormsModule],
  templateUrl: './notes-request-modal.component.html',
  styleUrl: './notes-request-modal.component.scss',
})
export class NotesRequestModalComponent {
  private readonly dialogRef = inject(MatDialogRef<NotesRequestModalComponent>);
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    notes: ['', [Validators.required, Validators.pattern(/\S+/)]],
  });

  submitNotes(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.dialogRef.close({
      notes: this.form.controls.notes.value,
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  get notesControl() {
    return this.form.controls.notes;
  }
}