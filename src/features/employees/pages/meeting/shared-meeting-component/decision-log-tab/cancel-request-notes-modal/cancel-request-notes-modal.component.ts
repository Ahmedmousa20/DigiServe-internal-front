// cancel-request-notes-modal.component.ts
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-cancel-request-notes-modal',
  standalone: true,
  imports: [CommonModule,TranslateModule],
  templateUrl: './cancel-request-notes-modal.component.html',
  styleUrl: './cancel-request-notes-modal.component.scss',
})
export class CancelRequestNotesModalComponent {
  data = inject(MAT_DIALOG_DATA) as { internalMessage?: string; externalMessage?: string };
  private dialogRef = inject(MatDialogRef<CancelRequestNotesModalComponent>);

  close(): void {
    this.dialogRef.close();
  }
}
