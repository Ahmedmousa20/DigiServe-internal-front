import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-exhibition-decision-and-agreement',
  imports: [AccordionModule, TableModule, CommonModule, TranslatePipe],
  templateUrl: './exhibition-decision-and-agreement.component.html',
  styleUrl: './exhibition-decision-and-agreement.component.scss',
})
export class ExhibitionDecisionAndAgreementComponent {
  @Input() data: any | null = null;
}
