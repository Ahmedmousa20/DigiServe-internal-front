import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { LanguageService } from '@/services/shared/language.service';
import { LocationDetailsDialogService } from '@/services/shared/location-details-dialog.service';
import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-metting-modification-place',
  imports: [TranslatePipe, AccordionModule, TableModule, CommonModule],
  templateUrl: './metting-modification-place.component.html',
  styleUrl: './metting-modification-place.component.scss',
})
export class MettingModificationPlaceComponent {
  
  readonly router = inject(Router);
  readonly langService = inject(LanguageService); 
  readonly serviceType = SERVICE_TYPE_ENUM;
  private readonly locationDetailsDialog = inject(LocationDetailsDialogService);
  @Input() data: any | null = null;

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.langService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  /** معرف المقر بعد التعديل - المواقع غير الدائمة ليس لها مقر مسجل */
  private get locationId(): number | null {
    return this.data?.locationId ?? this.data?.location?.id ?? null;
  }

  canOpenLocationDetails(): boolean {
    return !!this.locationId;
  }

  openLocationDetails(): void {
    this.locationDetailsDialog.open(this.locationId);
  }

  goToBaseRequest() {
    switch (this.data?.applicationInbox.fkServiceId) {
       case this.serviceType.INTERNSHIP:
         this.router.navigate([`internship-request-decision`, this.data?.applicationInbox.parentRequestNumber]);
        break;
       case this.serviceType.WORKSHOP:
        this.router.navigate([`workshop-request-decision`, this.data?.applicationInbox.parentRequestNumber]);
        break;
       case this.serviceType.GATHERING:
        this.router.navigate([`gathering-request-decision`, this.data?.applicationInbox.parentRequestNumber]);
        break;
       case this.serviceType.LECTURE:
        this.router.navigate([`lecture-request-decision`, this.data?.applicationInbox.parentRequestNumber]);
        break;
     }
  }
}
