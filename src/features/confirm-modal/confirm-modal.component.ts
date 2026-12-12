import { Component, inject, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-confirm-modal',
  templateUrl: './confirm-modal.component.html',
  styleUrls: ['./confirm-modal.component.scss'],
  standalone: true,
  imports: [TranslateModule],
})
export class ConfirmModalComponent implements OnInit {
  message!: string;

  constructor(
    public dialogRef: MatDialogRef<ConfirmModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { type: 'link' | 'unlink' }
  ) {}
  translateService = inject(TranslateService);
  ngOnInit() {
    if (this.data.type === 'link') {
      this.message = this.translateService.instant('CONFIRM_MODAL.LINK_ACCOUNT');
    } else if (this.data.type === 'unlink') {
      this.message = this.translateService.instant('CONFIRM_MODAL.UNLINK_ACCOUNT');
    }
  }

  confirm() {
    this.dialogRef.close(true);
  }

  cancel() {
    this.dialogRef.close(false);
  }
}
