import { LanguageService } from '@/services/shared/language.service';
import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-account-details-data',
  imports: [CommonModule, TranslatePipe],
  templateUrl: './account-details-data.component.html',
  styleUrl: './account-details-data.component.scss',
})
export class AccountDetailsDataComponent {
  @Input() headerData: any;
  /** Account linking request number (top-level `requestNumber` of the entity account details response). */
  @Input() requestNumber?: string | null;
  langService = inject(LanguageService);

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.langService.getLocalizedValueDynamic(item, baseProperty);
  }

}
