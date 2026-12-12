import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { TableModule } from 'primeng/table';
import { FileUploadComponent } from '../../../../../../../shared/file-upload';
import { serviceAttachmentsModel } from '@/models/services/shared/service-attachment';

@Component({
  selector: 'app-supporting-materials-event',
  standalone: true,
  imports: [TableModule, FileUploadComponent, TranslateModule, ReactiveFormsModule],
  templateUrl: './supporting-materials-event.component.html',
  styleUrl: './supporting-materials-event.component.scss',
})
export class SupportingMaterialsEventComponent implements OnChanges {
  @Input() serviceAttachments: serviceAttachmentsModel | any;

  // Use this for the table value (must be an array)
  attachmentsList: any[] = [];

  form = new FormGroup({
    attachments: new FormControl<string[]>([], { nonNullable: true }),
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['serviceAttachments']) return;

    this.attachmentsList = Array.isArray(this.serviceAttachments)
      ? this.serviceAttachments
      : (this.serviceAttachments?.attachments ?? []);

    const urls = (this.serviceAttachments?.urls ?? this.attachmentsList ?? [])
      .map((a: any) => a?.attachmentUrl ?? a?.url ?? a?.urls?.[0] ?? a)
      .filter(Boolean) as string[];

    this.form.get('attachments')!.setValue(urls);
  }
}
