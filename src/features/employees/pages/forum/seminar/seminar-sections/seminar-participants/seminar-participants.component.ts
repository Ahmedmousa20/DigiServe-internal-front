import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-seminar-participants',
  imports: [CommonModule, TranslatePipe, TableModule],
  templateUrl: './seminar-participants.component.html',
  styleUrl: './seminar-participants.component.scss',
})
export class SeminarParticipantsComponent {
  @Input() data: any | null = null;

  targetEntityAr = '';
  targetEntityEn = '';
  languageService = inject(LanguageService);

  ngOnInit(): void {
    this.setTargetEntityNames();
  }

  private setTargetEntityNames(): void {
    this.targetEntityAr = (this.data?.summitTargetEntities ?? [])
      .map((item: any) => item?.targetEntity?.lookupAr)
      .filter(Boolean)
      .join(' + ');

    this.targetEntityEn = (this.data?.summitTargetEntities ?? [])
      .map((item: any) => item?.targetEntity?.lookupEn)
      .filter(Boolean)
      .join(' + ');
  }

  get targetEntityText(): string {
    if (!this.targetEntityAr && !this.targetEntityEn) {
      return this.data?.otherTargetEntity;
    }

    return this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
      ? this.targetEntityAr
      : this.targetEntityEn;
  }
}
