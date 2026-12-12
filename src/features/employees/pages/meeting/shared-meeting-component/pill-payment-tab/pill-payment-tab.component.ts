import { Informative } from '@/models/features/exhibition/informative/informative';
import { Invoice } from '@/models/payment/invoice';
import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { InvoiceEmptyStateComponent } from '../../../../../../shared/empty-state/invoice-empty-state/invoice-empty-state.component';

@Component({
  selector: 'app-pill-payment-tab',
  imports: [CommonModule, TranslatePipe, InvoiceEmptyStateComponent],
  templateUrl: './pill-payment-tab.component.html',
  styleUrl: './pill-payment-tab.component.scss',
})
export class PillPaymentTabComponent implements OnInit {
  @Input() InformativeData: Informative | undefined;
  @Input() invoice!: Invoice | null | undefined;
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    console.log('InformativeData in PillPaymentTabComponent', this.InformativeData);
  }
}
