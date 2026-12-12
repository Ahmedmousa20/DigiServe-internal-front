import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FileUploadService } from '../../../../../shared/file-upload';
import { map, catchError, of, forkJoin } from 'rxjs';

@Component({
  selector: 'app-venue-images-modal',
  imports: [CommonModule],
  templateUrl: './venue-images-modal.component.html',
  styleUrl: './venue-images-modal.component.scss',
})
export class VenueImagesModalComponent {
  private dialogRef = inject(MatDialogRef<VenueImagesModalComponent>);
  private fileUploadService = inject(FileUploadService);

  currentImageIndex = 0;
  private dialogData = inject(MAT_DIALOG_DATA);
  // Sample venue images - replace with actual data passed from parent component
  venueImages: { id: number; photoId: string }[] = [];
  venueImageUrls: (string | null)[] = [];

  ngOnInit(): void {
    this.venueImages = this.dialogData.venueImages;
    this.loadVenueImageUrls();
  }
  nextImage(): void {
    if (this.currentImageIndex < this.venueImages.length - 1) {
      this.currentImageIndex++;
      this.scrollToActiveThumbnail();
    }
  }

  previousImage(): void {
    if (this.currentImageIndex > 0) {
      this.currentImageIndex--;
      this.scrollToActiveThumbnail();
    }
  }

  selectImage(index: number): void {
    this.currentImageIndex = index;
    this.scrollToActiveThumbnail();
  }

  private scrollToActiveThumbnail(): void {
    // Use setTimeout to wait for DOM update
    setTimeout(() => {
      const activeThumbnail = document.querySelector('.thumbnail-item.active') as HTMLElement;
      if (activeThumbnail) {
        activeThumbnail.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }, 0);
  }

  closeDialog(): void {
    this.dialogRef.close();
  }
  loadVenueImageUrls() {
    this.cleanupVenueImageUrls();
    this.venueImageUrls = new Array(this.venueImages.length).fill(null);

    const calls = this.venueImages.map((img) =>
      this.fileUploadService.downloadSingle(img.photoId).pipe(
        map((res: any) => {
          const blob = this.fileUploadService.base64ToBlob(res.fileBytes, res.contentType);
          return URL.createObjectURL(blob);
        }),
        catchError(() => of(null))
      )
    );

    forkJoin(calls).subscribe((urls) => {
      this.venueImageUrls = urls; // نفس الاندكس بتاع venueImages
    });
  }

  cleanupVenueImageUrls() {
    for (const url of this.venueImageUrls) {
      if (url) URL.revokeObjectURL(url);
    }
    this.venueImageUrls = [];
  }

  ngOnDestroy() {
    this.cleanupVenueImageUrls();
  }
}
