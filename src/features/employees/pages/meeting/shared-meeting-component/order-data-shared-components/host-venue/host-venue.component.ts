import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { MeetingHostPlaceModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { TableModule } from 'primeng/table';
import { LocationDetailsModalComponent } from './modals/location-details-modal/location-details-modal.component';

@Component({
  selector: 'app-host-venue',
  imports: [TableModule, CommonModule, TranslateModule],
  templateUrl: './host-venue.component.html',
  styleUrl: './host-venue.component.scss',
})
export class HostVenueComponent {
  @Input() hostPlace!: MeetingHostPlaceModel;
  languageService = inject(LanguageService);
  dialog = inject(MatDialog);

  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };

  isEnglish(): boolean {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }
  translate(item: any, field: string): string {
    return this.languageService.getPropretyArAndEnDynamic(item, field);
  }

  openLocationDetailsDialog(id?: number): void {
    const locationId = id ?? this.hostPlace?.fkLocationId;
    if (!locationId) return;

    this.dialog.open(LocationDetailsModalComponent, {
      ...this.dialogSize,
      data: locationId,
    });
  }
}
