import { TranslateModule } from '@ngx-translate/core';
import { timeOnlyToDate } from '@/utils/general-helper';
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
export interface EffectivenessData {
  nameAr: string;
  nameEn: string;
  shortName: string;
  issueAppointment: string;
  dueAppointment: string;
}
@Component({
  selector: 'app-effectiveness-data',
  imports: [CommonModule, TranslateModule],

  templateUrl: './effectiveness-data.component.html',
  styleUrl: './effectiveness-data.component.scss'
})
export class EffectivenessDataComponent {
  @Input() EffectivenessData!: EffectivenessData


}
