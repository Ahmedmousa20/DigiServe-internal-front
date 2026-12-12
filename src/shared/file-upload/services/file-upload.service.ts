import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { Observable, map, of, switchMap } from 'rxjs';
import { UrlService } from '@/services/url.service';
import {
  FileUploadRequest,
  FileUploadResponse,
  FileDownloadResponse,
} from '../models/file-upload.models';
import { Config } from '@/constants/config';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DomSanitizer } from '@angular/platform-browser';
import { ViewFilePopupComponent } from '../view-file-popup/view-file-popup.component';

/**
 * File Upload Service
 *
 * A service for handling file upload, download, and deletion operations with the backend API.
 * Files are converted to Base64 format before upload as per API requirements.
 *
 * @example
 * ```typescript
 * // Upload a file
 * this.fileUploadService.uploadSingle(file).subscribe({
 *   next: (event) => {
 *     if (event.type === 'progress') {
 *       console.log('Progress:', event.progress);
 *     } else if (event.type === 'response') {
 *       console.log('Uploaded:', event.data);
 *     }
 *   }
 * });
 * ```
 *
 * API Endpoints:
 * - Upload: POST /api/fileupload/UploadMulti
 * - Download: POST /api/fileupload/DownloadMultiple
 * - Delete: GET /api/fileupload/Remove?AttachmentsId={id}
 */
@Injectable({
  providedIn: 'root',
})
export class FileUploadService {
  //#region Dependencies
  private http = inject(HttpClient);
  private urlService = inject(UrlService);
  private sanitizer = inject(DomSanitizer);
  private dialog = inject(MatDialog);
  //#endregion

  //#region Upload Methods
  /**
   * Upload multiple files to the server
   *
   * Converts files to Base64 format and sends them to the server.
   * Provides real-time progress updates during upload.
   *
   * @param files - Array of File objects to upload
   * @returns Observable emitting progress events and final response
   *
   * @example
   * ```typescript
   * this.fileUploadService.uploadMultiple(files).subscribe({
   *   next: (event) => {
   *     if (event.type === 'progress') {
   *       console.log('Progress:', event.progress + '%');
   *     } else if (event.type === 'response') {
   *       console.log('Uploaded files:', event.data);
   *     }
   *   },
   *   error: (error) => console.error('Upload failed:', error)
   * });
   * ```
   */
  uploadMultiple(
    files: File[]
  ): Observable<{ type: 'progress' | 'response'; progress?: number; data?: FileUploadResponse[] }> {
    return new Observable((observer) => {
      const promises = files.map((file) => this.fileToBase64(file));

      Promise.all(promises).then((base64Files) => {
        const uploadRequests: FileUploadRequest[] = base64Files.map((base64, index) => ({
          name: files[index].name,
          mimeType: files[index].type,
          stream: base64,
        }));

        this.http
          .post<FileUploadResponse[]>(this.urlService.URLS.FILE_UPLOAD, uploadRequests, {
            reportProgress: true,
            observe: 'events',
            withCredentials: true,
          })
          .subscribe({
            next: (event) => {
              if (event.type === HttpEventType.UploadProgress && event.total) {
                const progress = Math.round((100 * event.loaded) / event.total);
                observer.next({ type: 'progress', progress });
              } else if (event.type === HttpEventType.Response) {
                observer.next({ type: 'response', data: event.body || [] });
                observer.complete();
              }
            },
            error: (error) => observer.error(error),
          });
      });
    });
  }

  /**
   * Upload a single file to the server
   *
   * Convenience method for uploading a single file.
   * Internally uses uploadMultiple with a single-item array.
   *
   * @param file - File object to upload
   * @returns Observable emitting progress events and final response
   *
   * @example
   * ```typescript
   * this.fileUploadService.uploadSingle(file).subscribe({
   *   next: (event) => {
   *     if (event.type === 'progress') {
   *       console.log('Progress:', event.progress + '%');
   *     } else if (event.type === 'response') {
   *       const attachmentId = event.data.id;
   *       console.log('File uploaded with ID:', attachmentId);
   *     }
   *   }
   * });
   * ```
   */
  uploadSingle(
    file: File
  ): Observable<{ type: 'progress' | 'response'; progress?: number; data?: FileUploadResponse }> {
    return this.uploadMultiple([file]).pipe(
      map((event) => {
        if (event.type === 'response' && event.data) {
          return { type: 'response' as const, data: event.data[0] };
        }
        return event as { type: 'progress'; progress: number };
      })
    );
  }
  //#endregion

  //#region Download Methods
  /**
   * Download multiple files from the server
   *
   * Retrieves files from the server as Base64 encoded strings.
   * Use downloadBase64File() to trigger browser download.
   *
   * @param attachmentIds - Array of server attachment IDs to download
   * @returns Observable of file download responses
   *
   * @example
   * ```typescript
   * this.fileUploadService.downloadMultiple(['id1', 'id2']).subscribe({
   *   next: (files) => {
   *     files.forEach(file => {
   *       this.fileUploadService.downloadBase64File(
   *         file.stream,
   *         file.name,
   *         file.mimeType
   *       );
   *     });
   *   }
   * });
   * ```
   */
  downloadMultiple(attachmentIds: string[]): Observable<FileDownloadResponse[]> {
    return this.http.post<FileDownloadResponse[]>(
      this.urlService.URLS.FILE_DOWNLOAD,
      attachmentIds,
      {
        withCredentials: true,
      }
    );
  }

  /**
   * Download a single file from the server
   *
   * Convenience method for downloading a single file.
   * Internally uses downloadMultiple with a single-item array.
   *
   * @param attachmentId - Server attachment ID to download
   * @returns Observable of file download response
   *
   * @example
   * ```typescript
   * this.fileUploadService.downloadSingle('attachment-id').subscribe({
   *   next: (file) => {
   *     this.fileUploadService.downloadBase64File(
   *       file.stream,
   *       file.name,
   *       file.mimeType
   *     );
   *   }
   * });
   * ```
   */
  downloadSingle(attachmentId: string): Observable<FileDownloadResponse> {
    return this.downloadMultiple([attachmentId]).pipe(map((files) => files[0]));
  }
  //#endregion

  //#region Delete Methods
  /**
   * Delete/Remove a file from the server
   *
   * Permanently removes a file from the server using its attachment ID.
   *
   * @param attachmentId - Server attachment ID to remove
   * @returns Observable of deletion response
   *
   * @example
   * ```typescript
   * this.fileUploadService.remove('attachment-id').subscribe({
   *   next: () => console.log('File deleted successfully'),
   *   error: (error) => console.error('Delete failed:', error)
   * });
   * ```
   */
  remove(attachmentId: string): Observable<void> {
    return this.http.get<void>(
      `${this.urlService.URLS.FILE_REMOVE}?AttachmentsId=${attachmentId}`,
      {
        withCredentials: true,
      }
    );
  }
  //#endregion

  //#region Helper Methods
  /**
   * Convert File object to Base64 string
   *
   * Reads a File object and converts it to Base64 format.
   * Removes the data URL prefix to return only the Base64 content.
   *
   * @param file - File to convert
   * @returns Promise resolving to Base64 string (without data URL prefix)
   * @private
   */
  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // Remove the data URL prefix (e.g., "data:image/png;base64,")
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = (error) => reject(error);
    });
  }

  /**
   * Convert Base64 string to Blob for download
   *
   * Decodes a Base64 string and creates a Blob object
   * that can be used for browser downloads.
   *
   * @param base64 - Base64 encoded file content
   * @param mimeType - MIME type of the file
   * @returns Blob object
   *
   * @example
   * ```typescript
   * const blob = this.fileUploadService.base64ToBlob(
   *   base64Content,
   *   'application/pdf'
   * );
   * ```
   */
  base64ToBlob(base64: string, mimeType: string): Blob {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  }

  /**
   * Trigger browser download of a Base64 encoded file
   *
   * Creates a temporary download link and triggers the browser's
   * download functionality. Automatically cleans up after download.
   *
   * @param base64 - Base64 encoded file content
   * @param fileName - Name for the downloaded file
   * @param mimeType - MIME type of the file
   *
   * @example
   * ```typescript
   * this.fileUploadService.downloadBase64File(
   *   file.stream,
   *   'document.pdf',
   *   'application/pdf'
   * );
   * ```
   */
  downloadBase64File(base64: string, fileName: string, mimeType: string): void {
    const blob = this.base64ToBlob(base64, mimeType);
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
  //#endregion

  PreviewFileInPopup(DocId: string) {
    let imageMimeTypes = Config.FILE_TYPES.DEFAULT_FILE_TYPES_IMAGE_ONLY;
    let iFrameMimeTypes = ['text/plain'];
    const dialogConfig = new MatDialogConfig();
    dialogConfig.maxWidth = '1024px';
    dialogConfig.width = '100%';
    return this.downloadSingle(DocId)
      .pipe(
        switchMap((response: any) => {
          if (response) {
            // var contentType = response.filemime;
            const blob = this.base64ToBlob(response.fileBytes, response.contentType);

            const url = URL.createObjectURL(blob);
            // prepare modal
            dialogConfig.data = {
              header: response.fileName,
              url: url,
              mimeType: response.contentType,
              rawData: response.fileBytes,
            };
            // open modal
            return of(true);
          } else {
            return of(false);
          }
        })
      )
      .subscribe((hasFile) => {
        if (hasFile) {
          if (dialogConfig.data.mimeType === 'application/pdf') {
            window.open(dialogConfig.data.url, '_blank');
          } else if (
            imageMimeTypes.includes(dialogConfig.data.mimeType) ||
            iFrameMimeTypes.includes(dialogConfig.data.mimeType)
          ) {
            dialogConfig.data.url = this.sanitizer.bypassSecurityTrustResourceUrl(
              dialogConfig.data.url
            );
            dialogConfig.data.isImage = imageMimeTypes.includes(dialogConfig.data.mimeType);
            this.dialog.open(ViewFilePopupComponent, dialogConfig);
          } else {
            const link = document.createElement('a');
            document.body.appendChild(link);
            link.setAttribute('href', dialogConfig.data.url);
            link.click();
            document.body.removeChild(link);
          }
        }
      });
  }
}
