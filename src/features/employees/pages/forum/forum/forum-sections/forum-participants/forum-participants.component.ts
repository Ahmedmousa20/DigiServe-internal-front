import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { Forum } from '@/models/features/summit/forum/forum';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';

@Component({
  selector: 'app-forum-participants',
  imports: [
    CommonModule,
    TranslatePipe,
    AccordionModule,
    TableModule,
    AttachmentOneFilePreviewComponent,
  ],
  templateUrl: './forum-participants.component.html',
  styleUrl: './forum-participants.component.scss'
})
export class ForumParticipantsComponent {
  @Input() data: Forum | null = null;
  targetEntityAr = '';
  targetEntityEn = '';
  languageService = inject(LanguageService);

  ngOnInit() {
    this.setLookupsStrings();
  }

  setLookupsStrings() {
    this.targetEntityAr = (this.data?.summitTargetEntities ?? [])
      .map((x: any) => x?.targetEntity?.lookupAr)
      .filter(Boolean)
      .join(' + ');

    this.targetEntityEn = (this.data?.summitTargetEntities ?? [])
      .map((x: any) => x?.targetEntity?.lookupEn)
      .filter(Boolean)
      .join(' + ');
  }

get targetEntityText(): string {
    if(!this.targetEntityAr && !this.targetEntityEn) {
      return this.data?.otherTargetEntity as string || '-';
    }
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.targetEntityAr
        : this.targetEntityEn)
    );
  }
}
