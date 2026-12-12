import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LanguageService } from '@/services/shared/language.service';
import { DatePipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { AccordionPanel, AccordionHeader, AccordionContent, Accordion } from 'primeng/accordion';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { userProfile } from '@/models/features/Login/Profile';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';

@Component({
  selector: 'app-account-registration-details',
  templateUrl: './account-registration-details.component.html',
  styleUrls: ['./account-registration-details.component.scss'],
  imports: [
    DatePipe,
    TranslateModule,
    AccordionPanel,
    AccordionHeader,
    AccordionContent,
    Accordion,
  ],
})
export class AccountRegistrationDetailsComponent implements OnInit {
  linkedAccount!: LinkedAccount | null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private languageService: LanguageService
  ) {}

  ngOnInit(): void {
    const resolvedData = this.route.snapshot.data['list'];
    console.log("tareeeeek",resolvedData)
    if (resolvedData) {
      this.linkedAccount = resolvedData;
    }
  }
  goBack(): void {
    this.router.navigate(['/linked-account-management']);
  }

  getCurrentLanguage() {
    return this.languageService.getCurrentLanguage();
  }

  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    if (!model) return '';
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? ((model[enKey] as string) ?? '')
      : ((model[arKey] as string) ?? '');
  }
}
