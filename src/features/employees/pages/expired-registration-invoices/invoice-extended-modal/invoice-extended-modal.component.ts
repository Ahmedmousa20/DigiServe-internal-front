import { InvoiceDetails } from '@/models/payment/invoice-details';
import { Clipboard } from '@angular/cdk/clipboard';
import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-invoice-extended-modal',
  standalone: true,
  imports: [TranslateModule, DatePipe],
  templateUrl: './invoice-extended-modal.component.html',
  styleUrl: './invoice-extended-modal.component.scss',
})
export class InvoiceExtendedModalComponent {
  private readonly dialogRef = inject(MatDialogRef<InvoiceExtendedModalComponent>);
  private readonly clipboard = inject(Clipboard);

  // The new invoice created by the extension
  readonly invoice = inject<InvoiceDetails>(MAT_DIALOG_DATA);

  copied = false;

  copyInvoiceNumber(): void {
    this.copied = this.clipboard.copy(String(this.invoice.invoiceNumber));
  }

  close(): void {
    this.dialogRef.close();
  }
}
