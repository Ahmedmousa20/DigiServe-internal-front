import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  OnChanges,
  OnInit,
  SimpleChanges,
  inject,
  forwardRef,
  ChangeDetectorRef,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { ProgressBarModule } from 'primeng/progressbar';
import {
  FileUploadItem,
  ValidationError,
  ValidationErrorType,
  FileStatus,
  FileUploadResponse,
  FileDownloadResponse,
} from './models/file-upload.models';
import { formatFileSize, isValidFileType, generateUUID } from './utils/file-upload.utils';
import { FileUploadService } from './services/file-upload.service';

/**
 * FileUploadComponent
 *
 * A reusable file upload component with support for:
 * - Single and multiple file uploads
 * - Drag and drop functionality
 * - File validation (size, type, count)
 * - Upload progress tracking
 * - File management (add, remove, status updates)
 * - Optional auto-upload to server
 * - RTL support
 * - Accessibility features
 *
 * @example
 * Manual mode (parent handles upload):
 * ```html
 * <app-file-upload
 *   [(files)]="uploadedFiles"
 *   (filesSelected)="onFilesSelected($event)">
 * </app-file-upload>
 * ```
 *
 * Auto-upload mode (component handles upload):
 * ```html
 * <app-file-upload
 *   [autoUpload]="true"
 *   [(files)]="uploadedFiles"
 *   (uploadComplete)="onUploadComplete($event)"
 *   (uploadError)="onUploadError($event)">
 * </app-file-upload>
 * ```
 */
@Component({
  selector: 'app-file-upload',
  imports: [CommonModule, TranslateModule, ButtonModule, ProgressBarModule, MessageModule],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FileUploadComponent),
      multi: true,
    },
  ],
})
export class FileUploadComponent implements OnChanges, ControlValueAccessor, OnInit {
  //#region Dependencies
  private fileUploadService = inject(FileUploadService);
  private translate = inject(TranslateService);
  private cdr = inject(ChangeDetectorRef);
  //#endregion

  //#region Inputs
  /**
   * Enable automatic upload to server
   * When true, files are automatically uploaded after selection
   * When false, parent component must handle upload via filesSelected event
   * @default false
   */
  @Input() autoUpload: boolean = false;

  /**
   * Enable multiple file upload mode
   * @default false
   */
  @Input() multiple: boolean = false;

  /**
   * Array of accepted file types (extensions or MIME types)
   * @default ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.png', '.jpg', '.jpeg']
   */
  @Input() acceptedFileTypes: string[] = [
    '.pdf',
    '.doc',
    '.docx',
    '.xls',
    '.xlsx',
    '.png',
    '.jpg',
    '.jpeg',
  ];

  /**
   * Maximum file size in bytes
   * @default 10485760 (10MB)
   */
  @Input() maxFileSize: number = 10485760; // 10MB in bytes

  /**
   * Maximum number of files allowed in multiple upload mode
   * @default 10
   */
  @Input() maxFileCount: number = 10;

  /**
   * Main text displayed in the upload zone
   * If not provided, uses translation key 'FILE_UPLOAD.UPLOAD_ZONE.TITLE'
   * @default undefined (uses i18n)
   */
  @Input() uploadZoneText?: string;

  /**
   * Sub-text displayed in the upload zone with file requirements
   * If not provided, uses translation key 'FILE_UPLOAD.UPLOAD_ZONE.SUBTITLE'
   * @default undefined (uses i18n)
   */
  @Input() uploadZoneSubText?: string;

  /**
   * Enable or disable drag-and-drop functionality
   * @default true
   */
  @Input() enableDragDrop: boolean = true;

  /**
   * Custom CSS class to apply to the component container
   * @default ''
   */
  @Input() customClass: string = '';

  /**
   * Disable the component (no file selection allowed)
   * @default false
   */
  @Input() disabled: boolean = false;

  /**
   * Enable readonly mode - displays files without upload/remove capabilities
   * @default false
   */
  @Input() readonly: boolean = false;

  /**
   * Enable download buttons for files
   * When readonly is true, this defaults to true
   * @default true
   */
  @Input() enableDownload: boolean = true;

  /**
   * Show file size in readonly mode
   * @default true
   */
  @Input() showFileSizeInReadonly: boolean = true;

  /**
   * Array of files in the upload queue
   * Allows parent component to control the file list
   * @default []
   */
  @Input() files: FileUploadItem[] = [];
  //#endregion

  //#region Outputs
  /**
   * Emitted when files are selected and validated
   * Contains array of native File objects
   */
  @Output() filesSelected = new EventEmitter<File[]>();

  /**
   * Emitted when a file is removed from the list
   * Contains the removed FileUploadItem
   */
  @Output() fileRemoved = new EventEmitter<FileUploadItem>();

  /**
   * Emitted when file validation fails
   * Contains validation error details
   */
  @Output() validationError = new EventEmitter<ValidationError>();

  /**
   * Emitted when the files array changes
   * Supports two-way binding with [(files)]
   */
  @Output() filesChange = new EventEmitter<FileUploadItem[]>();

  /**
   * Emitted when a file upload completes successfully (auto-upload mode only)
   * Contains the file item and server response
   */
  @Output() uploadComplete = new EventEmitter<{
    file: FileUploadItem;
    response: FileUploadResponse;
  }>();

  /**
   * Emitted when a file upload fails (auto-upload mode only)
   * Contains the file item and error details
   */
  @Output() uploadError = new EventEmitter<{ file: FileUploadItem; error: any }>();

  /**
   * Emitted when a file download is initiated
   */
  @Output() downloadStarted = new EventEmitter<FileUploadItem>();

  /**
   * Emitted when a file download completes successfully
   */
  @Output() downloadComplete = new EventEmitter<FileUploadItem>();

  /**
   * Emitted when a file download fails
   */
  @Output() downloadError = new EventEmitter<{ file: FileUploadItem; error: any }>();
  //#endregion

  //#region ViewChild
  /**
   * Reference to the hidden file input element
   */
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  //#endregion

  //#region Public Properties
  /**
   * Tracks whether files are being dragged over the upload zone
   */
  public isDragOver: boolean = false;

  /**
   * Expose FileStatus enum to template
   */
  public readonly FileStatus = FileStatus;

  /**
   * Array of validation error messages to display
   */
  public errorMessages: Array<{ id: string; message: string; timeout?: any }> = [];

  /**
   * Screen reader announcement text
   */
  public screenReaderAnnouncement: string = '';

  /**
   * Map of local file IDs to server attachment IDs (auto-upload mode only)
   */
  private uploadedFileIds: Map<string, string> = new Map();

  /**
   * Map of attachment IDs to FileUploadItem objects
   * Used to track existing files loaded from the server
   */
  private existingFileMap: Map<string, FileUploadItem> = new Map();

  /**
   * Track files currently being downloaded
   */
  private downloadingFiles: Set<string> = new Set();

  /**
   * Computed property: readonly mode enables download by default
   */
  public get shouldShowDownload(): boolean {
    return this.enableDownload || this.readonly;
  }

  /**
   * ControlValueAccessor callbacks
   */
  private onChange: (value: string[]) => void = () => {};
  private onTouched: () => void = () => {};

  /**
   * Translated text properties
   */
  public uploadZoneTextTranslated: string = '';
  public uploadZoneSubTextTranslated: string = '';
  public uploadButtonLabelTranslated: string = '';
  //#endregion

  //#region Public Methods
  /**
   * Programmatically trigger the file selection dialog
   * Opens the native file browser
   */
  public triggerFileSelect(): void {
    if (this.disabled) {
      return;
    }
    this.fileInput.nativeElement.click();
  }

  /**
   * Remove a file from the upload list
   * In auto-upload mode, also deletes the file from the server
   * Emits fileRemoved event with the removed file details
   * Emits filesChange event for two-way binding support
   * @param file - The file item to remove
   */
  public removeFile(file: FileUploadItem): void {
    // Find the index of the file in the array
    const index = this.files.findIndex((f) => f.id === file.id);

    if (index === -1) {
      return;
    }

    // If auto-upload is enabled, check if file has a server attachment ID
    if (this.autoUpload) {
      const attachmentId = this.uploadedFileIds.get(file.id);
      if (attachmentId) {
        this.fileUploadService.remove(attachmentId).subscribe({
          next: () => {
            this.uploadedFileIds.delete(file.id);
          },
          error: (error) => {
            console.error('Failed to delete file from server:', error);
            // Still remove from UI even if server delete fails
          },
        });
      }
    }

    // When removing a file with attachmentId, update form control
    if (file.attachmentId) {
      // Remove from existingFileMap
      this.existingFileMap.delete(file.attachmentId);
    }

    // Remove the file from the array
    this.files = this.files.filter((f) => f.id !== file.id);

    // Force change detection to ensure UI updates
    this.cdr.detectChanges();

    // Mark as touched - user interacted with the component
    this.onTouched();

    // Notify form control of value change
    // This will remove attachmentId from the array and call notifyFormControl()
    this.notifyFormControl();

    // Announce to screen readers
    this.translate
      .get('FILE_UPLOAD.ANNOUNCEMENTS.FILE_REMOVED', {
        fileName: file.name,
      })
      .subscribe((message) => {
        this.announceToScreenReader(message);
      });

    // Emit events
    this.fileRemoved.emit(file);
    this.filesChange.emit(this.files);
  }

  /**
   * Update the status of a file by its ID
   * Allows parent component to control upload progress and status
   * @param fileId - The unique identifier of the file to update
   * @param status - The new status to set
   * @param progress - Optional progress percentage (0-100)
   * @param error - Optional error message if status is ERROR
   */
  public updateFileStatus(
    fileId: string,
    status: FileStatus,
    progress?: number,
    error?: string
  ): void {
    // Find the file by ID
    const file = this.files.find((f) => f.id === fileId);

    if (!file) {
      console.warn(`File with ID ${fileId} not found`);
      return;
    }

    // Update file properties
    file.status = status;

    if (progress !== undefined) {
      file.progress = Math.max(0, Math.min(100, progress)); // Clamp between 0-100
    }

    if (error !== undefined) {
      file.error = error;
    }

    // Set uploadedAt timestamp when status is SUCCESS
    if (status === FileStatus.SUCCESS && !file.uploadedAt) {
      file.uploadedAt = new Date();
    }

    // Announce status changes to screen readers
    if (status === FileStatus.UPLOADING) {
      this.translate
        .get('FILE_UPLOAD.ANNOUNCEMENTS.FILE_UPLOADING', {
          fileName: file.name,
        })
        .subscribe((message) => {
          this.announceToScreenReader(message);
        });
    } else if (status === FileStatus.SUCCESS) {
      this.translate
        .get('FILE_UPLOAD.ANNOUNCEMENTS.FILE_UPLOAD_SUCCESS', {
          fileName: file.name,
        })
        .subscribe((message) => {
          this.announceToScreenReader(message);
        });
    } else if (status === FileStatus.ERROR) {
      this.translate
        .get('FILE_UPLOAD.ANNOUNCEMENTS.FILE_UPLOAD_ERROR', {
          fileName: file.name,
        })
        .subscribe((message) => {
          this.announceToScreenReader(message);
        });
    }

    // Force change detection to ensure UI updates
    this.cdr.detectChanges();

    // Emit filesChange event for two-way binding
    this.filesChange.emit(this.files);
  }

  /**
   * Clear all files from the upload list
   * Removes all files and emits filesChange event
   */
  public clearFiles(): void {
    this.files = [];
    this.uploadedFileIds.clear();
    this.filesChange.emit(this.files);
  }

  /**
   * Get server attachment IDs for successfully uploaded files (auto-upload mode only)
   * Also includes attachment IDs from existing files loaded via loadExistingFiles()
   * @returns Array of server attachment IDs
   */
  public getUploadedAttachmentIds(): string[] {
    return this.files
      .filter((f) => f.status === FileStatus.SUCCESS)
      .map((f) => {
        // Check if file has attachmentId (existing file) or uploadedFileIds (newly uploaded)
        return f.attachmentId || this.uploadedFileIds.get(f.id);
      })
      .filter((id): id is string => id !== undefined);
  }

  /**
   * Download a file from the server
   * Initiates download for a file that has an attachmentId
   * Emits download events and shows loading state during download
   * @param file - The file item to download
   */
  public downloadFile(file: FileUploadItem): void {
    // Check if file has attachmentId
    if (!file.attachmentId) {
      console.warn('Cannot download file without attachmentId:', file.name);
      this.translate
        .get('FILE_UPLOAD.VALIDATION.CANNOT_DOWNLOAD_NO_ID', {
          fileName: file.name,
        })
        .subscribe((message) => {
          this.addError(message);
        });
      return;
    }

    // Set isDownloading flag to true
    file.isDownloading = true;
    this.downloadingFiles.add(file.id);

    // Emit downloadStarted event
    this.downloadStarted.emit(file);

    // Announce to screen readers
    this.translate
      .get('FILE_UPLOAD.ANNOUNCEMENTS.FILE_DOWNLOADING', {
        fileName: file.name,
      })
      .subscribe((message) => {
        this.announceToScreenReader(message);
      });

    // Call FileUploadService.downloadSingle() with attachmentId
    this.fileUploadService.downloadSingle(file.attachmentId).subscribe({
      next: (response) => {
        // On success: call downloadBase64File() and emit downloadComplete
        this.fileUploadService.downloadBase64File(
          response.fileBytes,
          response.fileName,
          response.contentType
        );

        // Reset isDownloading flag immediately
        file.isDownloading = false;
        this.downloadingFiles.delete(file.id);
        this.cdr.detectChanges();

        // Emit downloadComplete event
        this.downloadComplete.emit(file);

        // Announce success to screen readers
        this.translate
          .get('FILE_UPLOAD.ANNOUNCEMENTS.FILE_DOWNLOAD_SUCCESS', {
            fileName: file.name,
          })
          .subscribe((message) => {
            this.announceToScreenReader(message);
          });
      },
      error: (error) => {
        // On error: emit downloadError and show error message
        console.error('Download failed:', error);

        // Reset isDownloading flag immediately
        file.isDownloading = false;
        this.downloadingFiles.delete(file.id);
        this.cdr.detectChanges();

        this.translate
          .get('FILE_UPLOAD.ERRORS.DOWNLOAD_FAILED', {
            fileName: file.name,
          })
          .subscribe((message) => {
            const errorMessage = error.error?.message || message;
            this.addError(errorMessage);
          });

        // Emit downloadError event
        this.downloadError.emit({ file, error });

        // Announce error to screen readers
        this.translate
          .get('FILE_UPLOAD.ANNOUNCEMENTS.FILE_DOWNLOAD_ERROR', {
            fileName: file.name,
          })
          .subscribe((message) => {
            this.announceToScreenReader(message);
          });
      },
    });
  }

  /**
   * Load existing files from attachment IDs
   * Fetches file metadata from the server and populates the files array
   * Used in edit mode to display previously uploaded files
   * @param attachmentIds - Array of server attachment IDs to load
   */
  public loadExistingFiles(attachmentIds: string[]): void {
    // Return early if array is empty
    if (!attachmentIds || attachmentIds.length === 0) {
      return;
    }

    // Call FileUploadService.downloadMultiple() to fetch file metadata
    this.fileUploadService.downloadMultiple(attachmentIds).subscribe({
      next: (responses) => {
        // For each response, create FileUploadItem with status SUCCESS
        const fileItems: FileUploadItem[] = responses.map((response, index) => {
          const fileItem: FileUploadItem = {
            id: generateUUID(),
            file: null, // No File object for existing files
            name: response.fileName,
            size: 0, // Size not provided in response, will be calculated from base64
            sizeFormatted: '', // Will be set below
            type: response.contentType,
            status: FileStatus.SUCCESS,
            progress: 100,
            uploadedAt: new Date(),
            attachmentId: attachmentIds[index], // Set attachmentId field
            isDownloading: false,
          };

          // Calculate size from base64 fileBytes if available
          if (response.fileBytes) {
            // Base64 size approximation: (base64Length * 3) / 4
            const base64Length = response.fileBytes.length;
            fileItem.size = Math.floor((base64Length * 3) / 4);
          }

          // Calculate and set sizeFormatted using formatFileSize utility
          fileItem.sizeFormatted = formatFileSize(fileItem.size);

          // Store in existingFileMap for tracking
          this.existingFileMap.set(attachmentIds[index], fileItem);

          return fileItem;
        });

        // Add items to files array
        this.files = [...this.files, ...fileItems];

        // Emit filesChange event
        this.filesChange.emit(this.files);

        // Announce to screen readers
        const fileCount = fileItems.length;
        const translationKey =
          fileCount === 1
            ? 'FILE_UPLOAD.ANNOUNCEMENTS.FILE_UPLOADED_SINGLE'
            : 'FILE_UPLOAD.ANNOUNCEMENTS.FILE_UPLOADED_MULTIPLE';

        this.translate.get(translationKey, { count: fileCount }).subscribe((message) => {
          this.announceToScreenReader(message);
        });
      },
      error: (error) => {
        // Catch service errors when fetching metadata
        console.error('Failed to load existing files:', error);

        // Display user-friendly error messages using addError()
        this.translate.get('FILE_UPLOAD.ERRORS.LOAD_EXISTING_FAILED').subscribe((message) => {
          const errorMessage = error.error?.message || message;
          this.addError(errorMessage);

          // Announce error to screen readers
          this.announceToScreenReader(message);
        });

        // Note: Partial failures are not supported by the current backend API
        // The downloadMultiple endpoint returns all files or fails completely
        // If partial failure support is needed, the backend would need to return
        // individual success/failure status for each attachment ID
      },
    });
  }

  /**
   * Add a validation error message to the display
   * Auto-dismisses after 5 seconds
   * @param message - The error message to display
   */
  public addError(message: string): void {
    const errorId = generateUUID();
    const timeout = setTimeout(() => {
      this.removeError(errorId);
    }, 5000); // Auto-dismiss after 5 seconds

    this.errorMessages.push({
      id: errorId,
      message: message,
      timeout: timeout,
    });
  }

  /**
   * Remove an error message from the display
   * @param errorId - The ID of the error to remove
   */
  public removeError(errorId: string): void {
    const errorIndex = this.errorMessages.findIndex((e) => e.id === errorId);

    if (errorIndex !== -1) {
      const error = this.errorMessages[errorIndex];

      // Clear the timeout if it exists
      if (error.timeout) {
        clearTimeout(error.timeout);
      }

      // Remove the error from the array
      this.errorMessages.splice(errorIndex, 1);
    }
  }
  //#endregion

  //#region Event Handlers - Keyboard
  /**
   * Handle keyboard events on the upload zone
   * Allows keyboard users to trigger file selection with Enter or Space
   * @param event - The keyboard event
   */
  public onUploadZoneKeydown(event: KeyboardEvent): void {
    if (this.disabled) {
      return;
    }

    // Trigger file selection on Enter or Space key
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.triggerFileSelect();
    }
  }

  /**
   * Handle keyboard events on the file input
   * @param _event - The keyboard event (unused, allows default behavior)
   */
  public onFileInputKeydown(_event: KeyboardEvent): void {
    // Allow default behavior for file input
  }

  /**
   * Handle keyboard events on delete buttons
   * @param event - The keyboard event
   * @param file - The file to delete
   */
  public onDeleteButtonKeydown(event: KeyboardEvent, file: FileUploadItem): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.removeFile(file);
    }
  }
  //#endregion

  //#region Event Handlers - Drag and Drop
  /**
   * Handle dragover event on the upload zone
   * Adds visual feedback and prevents default browser behavior
   * @param event - The drag event
   */
  public onDragOver(event: DragEvent): void {
    if (this.disabled || !this.enableDragDrop || this.readonly) {
      return;
    }

    // Prevent default behavior to allow drop
    event.preventDefault();
    event.stopPropagation();

    // Add visual feedback
    this.isDragOver = true;
  }

  /**
   * Handle dragleave event on the upload zone
   * Removes visual feedback when drag leaves the zone
   * @param event - The drag event
   */
  public onDragLeave(event: DragEvent): void {
    if (this.disabled || !this.enableDragDrop || this.readonly) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    // Remove visual feedback
    this.isDragOver = false;
  }

  /**
   * Handle drop event on the upload zone
   * Extracts files from DataTransfer and processes them through validation
   * @param event - The drag event
   */
  public onDrop(event: DragEvent): void {
    if (this.disabled || !this.enableDragDrop || this.readonly) {
      return;
    }

    // Prevent default browser behavior
    event.preventDefault();
    event.stopPropagation();

    // Remove visual feedback
    this.isDragOver = false;

    // Extract files from DataTransfer
    const dataTransfer = event.dataTransfer;
    if (!dataTransfer || !dataTransfer.files || dataTransfer.files.length === 0) {
      return;
    }

    const droppedFiles = Array.from(dataTransfer.files);

    // In single upload mode, only take the first file
    const filesToProcess = this.multiple ? droppedFiles : [droppedFiles[0]];

    // Process files through validation
    this.addValidatedFiles(filesToProcess);
  }
  //#endregion

  //#region Event Handlers - File Input
  /**
   * Handle file selection from the file input element
   * Processes selected files and emits filesSelected event
   * @param event - The change event from the file input
   */
  public onFileInputChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }

    const selectedFiles = Array.from(input.files);

    // In single upload mode, only take the first file
    const filesToProcess = this.multiple ? selectedFiles : [selectedFiles[0]];

    // Process files through validation
    this.addValidatedFiles(filesToProcess);

    // Reset the input value to allow selecting the same file again
    input.value = '';
  }
  //#endregion

  //#region Private Methods - Validation
  /**
   * Validates a single file against size and type constraints
   * @param file - The file to validate
   * @returns ValidationError if validation fails, null if valid
   */
  private validateFile(file: File): ValidationError | null {
    // Check file size
    if (file.size > this.maxFileSize) {
      const maxSizeMB = (this.maxFileSize / (1024 * 1024)).toFixed(2);
      let message = '';
      this.translate
        .get('FILE_UPLOAD.VALIDATION.FILE_SIZE_EXCEEDED', {
          fileName: file.name,
          maxSize: maxSizeMB,
        })
        .subscribe((text) => {
          message = text;
        });
      return {
        type: ValidationErrorType.FILE_SIZE_EXCEEDED,
        message: message,
        fileName: file.name,
      };
    }

    // Check file type
    if (!isValidFileType(file, this.acceptedFileTypes)) {
      const acceptedTypesStr = this.acceptedFileTypes.join(', ');
      let message = '';
      this.translate
        .get('FILE_UPLOAD.VALIDATION.INVALID_FILE_TYPE', {
          fileName: file.name,
          acceptedTypes: acceptedTypesStr,
        })
        .subscribe((text) => {
          message = text;
        });
      return {
        type: ValidationErrorType.INVALID_FILE_TYPE,
        message: message,
        fileName: file.name,
      };
    }

    return null;
  }

  /**
   * Processes selected files through validation and adds valid files to the list
   * Emits validation errors for invalid files and filesSelected event for valid files
   * @param selectedFiles - Array of files to validate and add
   */
  private addValidatedFiles(selectedFiles: File[]): void {
    // Mark as touched - user interacted with the component
    this.onTouched();

    // Check file count limit
    if (this.multiple) {
      // Calculate remaining slots: maxFileCount - files.length
      // This accounts for both existing files (loaded from attachmentIds) and newly added files
      const currentFileCount = this.files.length;
      const remainingSlots = this.maxFileCount - currentFileCount;
      const totalAfterAdd = currentFileCount + selectedFiles.length;

      // Prevent adding files if limit is reached
      if (remainingSlots <= 0) {
        this.translate
          .get('FILE_UPLOAD.VALIDATION.MAX_FILES_EXCEEDED', {
            maxFileCount: this.maxFileCount,
          })
          .subscribe((message) => {
            const error: ValidationError = {
              type: ValidationErrorType.MAX_FILES_EXCEEDED,
              message: message,
              fileName: undefined,
            };

            this.validationError.emit(error);
            this.addError(error.message);
          });
        return;
      }

      // Show appropriate error message if trying to add more files than available slots
      if (totalAfterAdd > this.maxFileCount) {
        this.translate
          .get('FILE_UPLOAD.VALIDATION.MAX_FILES_EXCEEDED_WITH_REMAINING', {
            remainingSlots: remainingSlots,
            maxFileCount: this.maxFileCount,
          })
          .subscribe((message) => {
            const error: ValidationError = {
              type: ValidationErrorType.MAX_FILES_EXCEEDED,
              message: message,
              fileName: undefined,
            };

            this.validationError.emit(error);
            this.addError(error.message);
          });

        // Only process files up to the limit
        selectedFiles = selectedFiles.slice(0, remainingSlots);
      }
    } else {
      // Single file mode: check if a file already exists
      if (this.files.length > 0) {
        this.translate.get('FILE_UPLOAD.VALIDATION.FILE_ALREADY_EXISTS').subscribe((message) => {
          const error: ValidationError = {
            type: ValidationErrorType.MAX_FILES_EXCEEDED,
            message: message,
            fileName: undefined,
          };

          this.validationError.emit(error);
          this.addError(error.message);
        });
        return;
      }
    }

    const validFiles: File[] = [];
    const validFileItems: FileUploadItem[] = [];

    // Validate each file
    for (const file of selectedFiles) {
      const validationError = this.validateFile(file);

      if (validationError) {
        // Emit validation error
        this.validationError.emit(validationError);
        this.addError(validationError.message);
      } else {
        // File is valid, add to valid files array
        validFiles.push(file);

        // Create FileUploadItem
        const fileItem: FileUploadItem = {
          id: generateUUID(),
          file: file,
          name: file.name,
          size: file.size,
          sizeFormatted: formatFileSize(file.size),
          type: file.type,
          status: FileStatus.PENDING,
          progress: 0,
        };

        validFileItems.push(fileItem);
      }
    }

    // Add valid files to the files array
    if (validFileItems.length > 0) {
      this.files = [...this.files, ...validFileItems];

      // Force change detection to ensure UI updates
      this.cdr.detectChanges();

      // Announce to screen readers
      const fileCount = validFileItems.length;
      const translationKey =
        fileCount === 1
          ? 'FILE_UPLOAD.ANNOUNCEMENTS.FILE_SELECTED_SINGLE'
          : 'FILE_UPLOAD.ANNOUNCEMENTS.FILE_SELECTED_MULTIPLE';

      this.translate.get(translationKey, { count: fileCount }).subscribe((message) => {
        this.announceToScreenReader(message);
      });

      // Emit filesSelected event
      this.filesSelected.emit(validFiles);
      this.filesChange.emit(this.files);

      // If auto-upload is enabled, upload files automatically
      if (this.autoUpload) {
        this.uploadFilesToServer(validFileItems, validFiles);
      }
    }
  }

  /**
   * Upload multiple files to the server in a single API call (auto-upload mode)
   * Updates file status and progress during upload
   * @param fileItems - The file items to upload
   * @param files - The native File objects
   * @private
   */
  private uploadFilesToServer(fileItems: FileUploadItem[], files: File[]): void {
    if (files.length === 0) {
      return;
    }

    // Update all files to uploading status
    fileItems.forEach((fileItem) => {
      this.updateFileStatus(fileItem.id, FileStatus.UPLOADING, 0);
    });

    // Upload all files in a single API call
    this.fileUploadService.uploadMultiple(files).subscribe({
      next: (event) => {
        if (event.type === 'progress' && event.progress !== undefined) {
          // Update progress for all files
          fileItems.forEach((fileItem) => {
            this.updateFileStatus(fileItem.id, FileStatus.UPLOADING, event.progress);
          });
        } else if (event.type === 'response' && event.data) {
          // Upload complete - map responses to file items
          event.data.forEach((responseStr, index) => {
            // Parse JSON string response
            let parsedResponse: any;
            try {
              parsedResponse =
                typeof responseStr === 'string' ? JSON.parse(responseStr) : responseStr;
            } catch (error) {
              console.error('Failed to parse upload response:', error);
              return;
            }

            const fileItem = fileItems[index];
            if (fileItem) {
              // Backend returns FileID (not id)
              const attachmentId = parsedResponse.FileID || parsedResponse.id;

              // Update status to success
              this.updateFileStatus(fileItem.id, FileStatus.SUCCESS, 100);

              // Store the server attachment ID
              this.uploadedFileIds.set(fileItem.id, attachmentId);

              // Set attachmentId on the file object so download button appears
              fileItem.attachmentId = attachmentId;

              // Emit upload complete event for each file
              this.uploadComplete.emit({
                file: fileItem,
                response: {
                  id: attachmentId,
                  url: parsedResponse.url || '',
                  fileName: fileItem.name,
                },
              });
            }
          });

          // Notify form control after all files are processed
          this.notifyFormControl();
        }
      },
      error: (error) => {
        // Upload failed - mark all files as error
        this.translate.get('FILE_UPLOAD.ERRORS.UPLOAD_FAILED').subscribe((message) => {
          const errorMessage = error.error?.message || message;
          fileItems.forEach((fileItem) => {
            this.updateFileStatus(fileItem.id, FileStatus.ERROR, 0, errorMessage);

            // Emit upload error event for each file
            this.uploadError.emit({
              file: fileItem,
              error: error,
            });
          });
        });

        console.error('Upload failed:', error);
      },
    });
  }
  //#endregion

  //#region Lifecycle Hooks
  /**
   * Angular lifecycle hook called on component initialization
   * Initializes translations for upload zone texts
   */
  ngOnInit(): void {
    this.initializeTranslations();
  }

  /**
   * Angular lifecycle hook called when input properties change
   * Handles files input changes from parent component
   * @param changes - Object containing the changed properties
   */
  ngOnChanges(changes: SimpleChanges): void {
    // Handle files input changes from parent
    if (changes['files'] && !changes['files'].firstChange) {
      // Files array was updated by parent component
      // Emit filesChange event to notify parent of the change
      // This ensures two-way binding stays in sync
      this.filesChange.emit(this.files);
    }

    // Re-initialize translations if inputs change
    if (
      changes['uploadZoneText'] ||
      changes['uploadZoneSubText'] ||
      changes['maxFileCount'] ||
      changes['maxFileSize']
    ) {
      this.initializeTranslations();
    }
  }
  //#endregion

  //#region Private Methods - Translations
  /**
   * Initialize translations for upload zone texts
   * Uses provided inputs or falls back to i18n translations
   * @private
   */
  private initializeTranslations(): void {
    // Upload zone title
    if (this.uploadZoneText) {
      this.uploadZoneTextTranslated = this.uploadZoneText;
    } else {
      // Use button label for simple mode (no drag-drop), title for drag-drop mode
      const titleKey = !this.enableDragDrop
        ? 'FILE_UPLOAD.UPLOAD_ZONE.BUTTON_LABEL'
        : 'FILE_UPLOAD.UPLOAD_ZONE.TITLE';

      this.translate.get(titleKey).subscribe((text) => {
        this.uploadZoneTextTranslated = text;
      });
    }

    // Button label for simple mode
    this.translate.get('FILE_UPLOAD.UPLOAD_ZONE.BUTTON_LABEL').subscribe((text) => {
      this.uploadButtonLabelTranslated = text;
    });

    // Upload zone subtitle with interpolation
    if (this.uploadZoneSubText) {
      this.uploadZoneSubTextTranslated = this.uploadZoneSubText;
    } else {
      const maxSizeMB = (this.maxFileSize / (1024 * 1024)).toFixed(0);
      this.translate
        .get('FILE_UPLOAD.UPLOAD_ZONE.SUBTITLE', {
          maxFileCount: this.maxFileCount,
          maxFileSize: maxSizeMB,
        })
        .subscribe((text) => {
          this.uploadZoneSubTextTranslated = text;
        });
    }
  }
  //#endregion

  //#region Private Methods - Accessibility
  /**
   * Announce a message to screen readers
   * @param message - The message to announce
   */
  private announceToScreenReader(message: string): void {
    this.screenReaderAnnouncement = message;

    // Clear the announcement after a short delay to allow for multiple announcements
    setTimeout(() => {
      this.screenReaderAnnouncement = '';
    }, 1000);
  }
  //#endregion

  //#region Template Helper Methods
  /**
   * TrackBy function for file list to improve performance
   * @param _index - The index of the item (unused)
   * @param file - The file item
   * @returns The unique identifier for the file
   */
  public trackByFileId(_index: number, file: FileUploadItem): string {
    return file.id;
  }

  /**
   * TrackBy function for error messages to improve performance
   * @param _index - The index of the item (unused)
   * @param error - The error item
   * @returns The unique identifier for the error
   */
  public trackByErrorId(_index: number, error: { id: string; message: string }): string {
    return error.id;
  }

  /**
   * Get ARIA label for a file item
   * @param file - The file item
   * @returns The ARIA label text
   */
  public getFileAriaLabel(file: FileUploadItem): string {
    let statusText = '';

    // Check if file is currently being downloaded
    if (file.isDownloading) {
      this.translate.get('FILE_UPLOAD.STATUS.DOWNLOADING').subscribe((text) => {
        statusText = text;
      });
    } else {
      switch (file.status) {
        case FileStatus.PENDING:
          this.translate.get('FILE_UPLOAD.STATUS.PENDING').subscribe((text) => {
            statusText = text;
          });
          break;
        case FileStatus.UPLOADING:
          this.translate
            .get('FILE_UPLOAD.STATUS.UPLOADING_PROGRESS', {
              progress: file.progress,
            })
            .subscribe((text) => {
              statusText = text;
            });
          break;
        case FileStatus.SUCCESS:
          this.translate.get('FILE_UPLOAD.STATUS.SUCCESS').subscribe((text) => {
            statusText = text;
          });
          break;
        case FileStatus.ERROR:
          this.translate.get('FILE_UPLOAD.STATUS.ERROR').subscribe((text) => {
            statusText = text;
            if (file.error) {
              statusText += `: ${file.error}`;
            }
          });
          break;
      }
    }

    // Add downloadable status when download is available
    if (this.shouldShowDownload && file.attachmentId && !file.isDownloading) {
      this.translate.get('FILE_UPLOAD.STATUS.DOWNLOADABLE').subscribe((text) => {
        statusText += ', ' + text;
      });
    }

    return `${file.name}, ${file.sizeFormatted}, ${statusText}`;
  }

  /**
   * Get the upload zone description for accessibility
   * @returns The description text
   */
  public getUploadZoneDescription(): string {
    const fileTypes = this.acceptedFileTypes.join(', ');
    const maxSizeMB = (this.maxFileSize / (1024 * 1024)).toFixed(0);

    let description = '';
    const modeKey = this.multiple
      ? 'FILE_UPLOAD.ARIA.MODE_MULTIPLE'
      : 'FILE_UPLOAD.ARIA.MODE_SINGLE';

    this.translate.get(modeKey).subscribe((modeText) => {
      const dragDropKey = this.enableDragDrop
        ? 'FILE_UPLOAD.UPLOAD_ZONE.CLICK_OR_DRAG'
        : 'FILE_UPLOAD.UPLOAD_ZONE.CLICK_TO_SELECT';

      this.translate.get(dragDropKey).subscribe((dragDropText) => {
        this.translate
          .get('FILE_UPLOAD.ARIA.UPLOAD_ZONE_DESCRIPTION', {
            mode: modeText,
            maxSize: maxSizeMB,
            maxCount: this.maxFileCount,
            types: fileTypes,
            dragDropText: dragDropText,
          })
          .subscribe((text) => {
            description = text;
          });
      });
    });

    return description;
  }
  //#endregion

  //#region ControlValueAccessor Implementation
  /**
   * Write a new value to the element (from form control)
   * Handles programmatic value changes from the form control
   * @param value - Array of attachment IDs
   */
  writeValue(value: string[] | null): void {
    // Handle programmatic value changes from form control
    if (!value || !Array.isArray(value)) {
      // If value is null, undefined, or not an array, clear files
      if (value !== null && value !== undefined) {
        console.warn('Invalid value type for FileUploadComponent. Expected array of strings.');
      }
      return;
    }

    // Check if value is a non-empty array of strings
    if (value.length > 0 && value.every((item) => typeof item === 'string')) {
      // If yes, call loadExistingFiles() with the attachment IDs
      this.loadExistingFiles(value);
      return;
    }

    // Maintain existing behavior for other value types
    // In auto-upload mode, we can't reconstruct files from attachment IDs
    // The form control value represents the uploaded attachment IDs
    // This is primarily for form initialization scenarios
    if (this.autoUpload && value.length > 0) {
      console.log('Form control initialized with attachment IDs:', value);
      // Store the attachment IDs for reference
      // Note: We cannot reconstruct FileUploadItem objects from IDs alone
      // This is expected behavior - the component manages its own file list
    }
  }

  /**
   * Register a callback function to call when the value changes
   * @param fn - Callback function
   */
  registerOnChange(fn: (value: string[]) => void): void {
    this.onChange = fn;
  }

  /**
   * Register a callback function to call when the control is touched
   * @param fn - Callback function
   */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /**
   * Set the disabled state of the component
   * Propagates disabled state from form control to component
   * @param isDisabled - Whether the component should be disabled
   */
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  /**
   * Notify form control of value changes
   * Called internally after file operations that affect attachment IDs
   * Ensures form control stays synchronized with uploaded files
   * @private
   */
  private notifyFormControl(): void {
    const attachmentIds = this.getUploadedAttachmentIds();
    console.log(
      '🔔 Notifying form control. AutoUpload:',
      this.autoUpload,
      'Attachment IDs:',
      attachmentIds
    );
    this.onChange(attachmentIds);
  }
  //#endregion
}
