import { Component, inject, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { DIALOG_ENUM } from '@/enums/dialog-enum';
import { ToastService } from '@/services/shared/toast-service.service';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';

@Component({
  selector: 'app-responsible-person',
  standalone: true,
  imports: [FormsModule, SelectModule, TranslatePipe],
  templateUrl: './responsible-person.component.html',
  styleUrl: './responsible-person.component.scss',
})
export class ResponsiblePersonComponent implements OnInit {
  employees: any[] = [];
  selectedEmployee: any = null;
  languageService = inject(LanguageService);
  toastr: ToastService = inject(ToastService);
  translate = inject(TranslateService);
  applicationinboxservice: ApplicationInboxRequestService = inject(ApplicationInboxRequestService);

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<ResponsiblePersonComponent>
  ) {}

  ngOnInit(): void {
    this.employees = this.data?.employees.list || [];
  }

  confirm() {
    if (!this.selectedEmployee) return;

    this.applicationinboxservice
      .assignResonsible(this.data?.model?.requestNumber, this.selectedEmployee)
      .subscribe({
        next: () => {
          this.toastr.show(
            'success',
            this.translate.instant('COMMON.ASSIGNED_SUCCESSFULLY'),
            this.translate.instant('COMMON.ASSIGNED_SUCCESSFULLY')
          );
          this.dialogRef.close(this.selectedEmployee);
        },
        error: (err) => {
          this.toastr.show(
            'error',
            this.translate.instant('COMMON.ASSIGN_ERROR'),
            this.translate.instant('COMMON.ASSIGN_ERROR')
          );
        },
      });
  }

  cancel() {
    this.dialogRef.close();
  }

  isEnglish() {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }

  getResponsibleUserPropName() {
    return this.isEnglish() ? 'fullNameEn' : 'fullNameAr';
  }
}
