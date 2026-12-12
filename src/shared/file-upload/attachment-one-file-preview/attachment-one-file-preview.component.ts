import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FileUploadService } from '..';

@Component({
  selector: 'app-attachment-one-file-preview',
  imports: [CommonModule, TranslateModule],
  templateUrl: './attachment-one-file-preview.component.html',
  styleUrl: './attachment-one-file-preview.component.scss',
})
export class AttachmentOneFilePreviewComponent {
  private fileUploadService = inject(FileUploadService);
  @Input() label!: string;

  @Input({ required: true }) fileName!: string | undefined | null;

  @Input({ required: true }) fileUrl!: string | undefined | null;

  @Input() showView = true;

  @Input() onView?: () => void;

  viewFile() {
    if (!this.fileUrl) return;

    this.fileUploadService.PreviewFileInPopup(this.fileUrl);
  }
}
