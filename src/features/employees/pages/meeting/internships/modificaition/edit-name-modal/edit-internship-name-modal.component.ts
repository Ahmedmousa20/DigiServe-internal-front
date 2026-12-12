import { mode } from 'crypto-js';
import { Component, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TranslateModule } from '@ngx-translate/core';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { UPDATE_MODAL_TYPE, UpdateServiceModel } from '@/models/shared/write-models/update/update-model';
import { InternshipModificationService } from '@/services/Services/meetings/internships/modification/internship-modification.service';
import { CustomValidators } from '@/validators/custom-validators';
import { InternshipService } from '@/services/Services/meetings/internships/new/internship.service';

@Component({
  selector: 'app-edit-internship-name-modal',
  standalone: true,
  imports: [InputTextModule, ReactiveFormsModule, TranslateModule],
  templateUrl: './edit-internship-name-modal.component.html',
  styleUrl: './edit-internship-name-modal.component.scss',
})
export class EditInternshipNameModalComponent extends BasePopupComponent<UpdateServiceModel> {
  // #region BasePopup Overrides
  override model!: UpdateServiceModel;
  override form!: FormGroup;
  // #endregion

  // #region DI
  private readonly fb = inject(FormBuilder);
  private readonly internshipModificationService = inject(InternshipModificationService);
  private readonly internshipService = inject(InternshipService);
  // #endregion

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: UpdateServiceModel,
    public override dialogRef: MatDialogRef<EditInternshipNameModalComponent>
  ) {
    super();
  }


  override buildForm(): void {
    this.form = UpdateServiceModel.buildNameFormGroup(this.fb, this.model?.nameModel ?? null);
  }

  override initPopup(): void {
    this.model = new UpdateServiceModel().clone<UpdateServiceModel>(this.data);
    this.model.nameModel ??= { nameAr: null, nameEn: null, shortName: null };
    this.model.dateModel ??= null;
  }


  override beforeSave(): boolean {
    return this.form.valid;
  }

  override prepareModel(model: UpdateServiceModel, form: FormGroup): UpdateServiceModel {
    const updated = new UpdateServiceModel().clone<UpdateServiceModel>(model);
    updated.requestNumber = model.requestNumber;
    updated.dateModel = null;
    updated.nameModel = form.value.nameModel;
    return updated;
  }

  override saveFail(_error: Error): void { }

  override afterSave(updated: UpdateServiceModel, dialogRef: MatDialogRef<any, any>) {
    // this.updateService.updateInternalEmployee(updated).subscribe({
    //   next: () => dialogRef.close(updated),
    //   error: () => { },
    // });
  }

  saveName(): void {
    if (this.form.invalid) return;

    const payload = new UpdateServiceModel();
    delete (payload as any).$$__service_name__$$;
    payload.requestNumber = this.model.requestNumber;
    payload.dateModel = null;
    payload.nameModel = this.form.value.nameModel;


    switch (this.model.type) {
      case UPDATE_MODAL_TYPE.INTERNSHIP_MODIFICATION:
        this.internshipModificationService.updateInternalEmployee(payload).subscribe({
          next: () => this.dialogRef.close(payload),
          error: () => { },
        });
        break;
      case UPDATE_MODAL_TYPE.INTERNSHIP:
        this.internshipService.updateInternalEmployee(payload).subscribe({
          next: () => this.dialogRef.close(payload),
          error: () => { },
        });
        break;
      default:
        this.dialogRef.close(payload)
        break;
    }

  }
}
