import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { STATUS_ENUM } from '@/enums/status-enum';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-basic-data',
  imports: [TranslatePipe, AccordionModule, TableModule, CommonModule],
  templateUrl: './basic-data.component.html',
  styleUrl: './basic-data.component.scss',
})
export class BasicDataComponent implements OnChanges {
  @Input() data: any | null = null;
  @Output() edit = new EventEmitter<void>();
  languageService = inject(LanguageService);
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  mediaCoverageAr = '';
  mediaCoverageEn = '';

  ngOnInit() {
    this.setLookupsStrings();
  }
  onEditClick() {
    this.edit.emit();
  }

  //listen to data changes in parent to apply it
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this.data = changes['data'].currentValue;
    }
  }

  isEnglish(): boolean {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }
  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.data?.applicationInbox,
      this.cookieService.getUserRole() ?? []
    );
  }

  setLookupsStrings() {
    this.mediaCoverageAr = (this.data?.informativeMediaCoverageLevels ?? [])
      .map((x: any) => x?.mediaCoverageLevel?.lookupAr)
      .filter(Boolean)
      .join(' + ');

    this.mediaCoverageEn = (this.data?.informativeMediaCoverageLevels ?? [])
      .map((x: any) => x?.mediaCoverageLevel?.lookupEn)
      .filter(Boolean)
      .join(' + ');
  }

  get mediaCoverageText(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.mediaCoverageAr
        : this.mediaCoverageEn) || '-'
    );
  }
}
