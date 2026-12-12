import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MenuItem } from 'primeng/api';
import { EditNameModalComponent } from '../modals/edit-name-modal/edit-name-modal.component';
import { UserDetailsModalComponent } from '../modals/user-details-modal/user-details-modal.component';
import { EditRequestNotesModalComponent } from '../../../meeting/workshop/workshop-modification/modals/edit-request-notes-modal/edit-request-notes-modal.component';
import { AccordionModule } from 'primeng/accordion';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { TranslateModule } from '@ngx-translate/core';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { Textarea } from 'primeng/textarea';
import { InformativeModification } from '@/models/features/exhibition/informative-modification/informative-modifiction';
import { Informative } from '@/models/features/exhibition/informative/informative';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { EditEventDateComponent } from '../../introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { InformativeModificationService } from '@/services/features/exhibition/informative-modification/informative-modification.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LanguageService } from '@/services/shared/language.service';
import { convertDate, formatDateToUtcMidnightISO } from '@/utils/general-helper';
import { ReasonModificationModel } from '@/models/features/exhibition/informative-modification/reason-modification-model';
import { userProfile } from '@/models/features/Login/Profile';
import { InformativeDateModel } from '@/models/features/exhibition/informative-modification/informative-date-model';
import { InformativePlaceModel } from '@/models/features/exhibition/informative-modification/informative-place-model';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { FileUploadComponent } from '../../../../../../shared/file-upload';
import { CookieService } from '@/services/shared/cookie.service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { DateComponent } from "../../shared/order-data-shared/date/date.component";

@Component({
  selector: 'app-informative-licensing-officer-edit-request',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    TabsModule,
    DatePickerModule,
    InputTextModule,
    DatePipe,
    TranslatePipe,
    TranslateModule,
    DatePipe,
    CommonModule,
    DecimalPipe,
    SharedDecisionSectionComponent,
    FileUploadComponent,
    DateComponent
],
  templateUrl: './informative-licensing-officer-edit-request.component.html',
  styleUrl: './informative-licensing-officer-edit-request.component.scss',
})
export class InformativeLicensingOfficerEditRequestComponent {
  tabValue: string = '0';
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  dialog = inject(MatDialog);
  items: MenuItem[] | undefined;

  attendance: any[] = [];
  private route = inject(ActivatedRoute);

  declare informative: Informative;
  declare modificationReason: ReasonModificationModel;
  declare modification: any;
  declare userProfile: userProfile;
  declare modificationDateModel: InformativeDateModel;
  declare modificationPlaceModel: InformativePlaceModel;
  languageService = inject(LanguageService);
  declare applicationInbox: any;
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  modificationService = inject(InformativeModificationService);
  // File upload arrays for document management
  workplanFiles: any[] = [];
  generalEventPlanFiles: any[] = [];
  eventLocationBookingFiles: any[] = [];
  routerService = inject(Router);

  ngOnInit() {
    const resolved = this.route.snapshot.data['data'];
    this.informative = resolved.informative;
    this.applicationInbox = resolved.modification.inbox;
    console.log(this.applicationInbox);
    this.modification = resolved.modification;

    const dateModel = resolved.modification.informativeModificationModel.informativeDateModel;
    if (dateModel?.issueDateGregorian)
      dateModel.issueDateGregorian = new Date(dateModel.issueDateGregorian as any);
    if (dateModel?.dueDateGregorian)
      dateModel.dueDateGregorian = new Date(dateModel.dueDateGregorian as any);

    this.modificationDateModel = dateModel;

    this.modificationPlaceModel =
      resolved.modification.informativeModificationModel.informativePlaceModel;
    this.modificationReason = resolved.modification.reasonModificationModel;
    this.userProfile =
      resolved.modification.informativeModificationModel?.creationUser || new userProfile();
    console.log('Resolved modification:', this.modification);

    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.attendance = [{}];
    this.loadExistingFiles();
  }
  changeDateDialog(): void {
    const model = this.modification?.informativeModificationModel?.informativeDateModel;

    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: {
        issueDateGregorian: model?.issueDateGregorian,
        issueDateHijri: model?.issueDateHijri,
        dueDateGregorian: model?.dueDateGregorian,
        dueDateHijri: model?.dueDateHijri,
        timeFrom: model?.timeFrom,
        timeTo: model?.timeTo,
        serviceTypeId: SERVICE_TYPE_ENUM.AWARENESS,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;

      const requestNumber = this.modification?.informativeModificationModel?.requestNumber;
      if (!requestNumber) {
        console.error('❌ Request number is missing');
        return;
      }

      const informativeDateModel = new InformativeDateModel();
      if (model) Object.assign(informativeDateModel, model);
      informativeDateModel.issueDateGregorian = formatDateToUtcMidnightISO(
        result.issueDateGregorian
      ) as any;
      informativeDateModel.dueDateGregorian = formatDateToUtcMidnightISO(
        result.dueDateGregorian
      ) as any;
      informativeDateModel.timeFrom = (result.timeFrom ? `${result.timeFrom}:00` : null) as any;
      informativeDateModel.timeTo = (result.timeTo ? `${result.timeTo}:00` : null) as any;

      this.modificationService.updateDate(requestNumber, informativeDateModel).subscribe({
        next: () => {
          // Update local modification object with the new date values
          if (this.modification?.informativeModificationModel) {
            this.modification.informativeModificationModel.informativeDateModel = {
              ...(this.modification.informativeModificationModel.informativeDateModel ?? {}),
              ...informativeDateModel,
            };
            this.modificationDateModel =
              this.modification.informativeModificationModel.informativeDateModel;
          }
        },
        error: (error) => console.error('❌ Update failed:', error),
      });
    });
  }

  changeNameDialog(): void {
    let dialogConfig: MatDialogConfig = new MatDialogConfig();

    // Pass the current modification model to the dialog
    dialogConfig.data = {
      modificationModel: this.modification,
      modificationId: this.modification?.id,
    };

    dialogConfig.width = this.dialogSize.width;
    dialogConfig.maxWidth = this.dialogSize.maxWidth;

    const dialogRef = this.dialog.open(EditNameModalComponent as any, dialogConfig);

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.success) {
        console.log('✅ Name updated, refreshing local data');

        // ✅ Update the local modification object with new values
        if (this.modification?.informativeModificationModel) {
          this.modification.informativeModificationModel.nameAr = result.nameAr;
          this.modification.informativeModificationModel.nameEn = result.nameEn;
        }

        // Optional: If you need to refresh the entire object from the server
        // this.refreshModificationData();

        console.log('Updated modification:', this.modification);
      }
    });
  }
  viewDetailsModal(): void {
    let dialogConfig: MatDialogConfig = new MatDialogConfig();
    dialogConfig.data = {
      userProfile: this.userProfile,
      fkCompanyId: this.applicationInbox.fkCompanyId,
      entityTypeId: this.applicationInbox.entityTypeId,
    };
    dialogConfig.width = this.dialogSize.width;
    dialogConfig.maxWidth = this.dialogSize.maxWidth;
    const dialogRef = this.dialog.open(UserDetailsModalComponent as any, dialogConfig);
    dialogRef.afterClosed().subscribe();
  }
  viewNotesModal() {
    const dialogRef = this.dialog.open(EditRequestNotesModalComponent as any, this.dialogSize);
    dialogRef.afterClosed().subscribe();
  }
  isEnglish(): boolean {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }
  convertDate(date: Date): string | null {
    return convertDate(date, 'g', 'h');
  }

  onDecisionSubmit(decision: any): void {
    console.log('Decision submitted:', decision);
    // Handle decision submission logic here
  }

  onDecisionCancel(): void {
    console.log('Decision canceled');
  }

  onDecisionChange(decision: any): void {
    console.log('Decision changed:', decision);
  }

  // Load existing files from model for display (readonly mode)
  private loadExistingFiles(): void {
    console.log('Loading existing files from modificationPlaceModel:', this.modificationPlaceModel);
    // Load workplan file
    if (this.modificationPlaceModel?.workplanDocId) {
      this.workplanFiles = [
        {
          id: this.modificationPlaceModel.workplanDocId,
          name: this.modificationPlaceModel.workplanDocId,
          attachmentId: this.modificationPlaceModel.workplanDocId,
        },
      ];
    }

    // Load general event plan file
    if (this.modificationPlaceModel?.generalEventPlanDocId) {
      this.generalEventPlanFiles = [
        {
          id: this.modificationPlaceModel.generalEventPlanDocId,
          name: this.modificationPlaceModel.generalEventPlanDocId,
          attachmentId: this.modificationPlaceModel.generalEventPlanDocId,
        },
      ];
    }

    // Load event location booking file
    if (this.modificationPlaceModel?.bokkEventLocationDocId) {
      this.eventLocationBookingFiles = [
        {
          id: this.modificationPlaceModel.bokkEventLocationDocId,
          name: this.modificationPlaceModel.bokkEventLocationDocId,
          attachmentId: this.modificationPlaceModel.bokkEventLocationDocId,
        },
      ];
    }
  }

  // File view/download handlers (for readonly mode)
  onWorkplanFileDownload(file: any): void {
    console.log('Download workplan file:', file);
  }

  onGeneralEventPlanFileDownload(file: any): void {
    console.log('Download general event plan file:', file);
  }

  onEventLocationBookingFileDownload(file: any): void {
    console.log('Download event location booking file:', file);
  }

  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.applicationInbox,
      this.cookieService.getUserRole() ?? []
    );
  }

  navigateToMainRequest(): void {
    this.routerService.navigate(['/informative-decision', this.informative.requestNumber]);
  }
}
