import { Component, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { TranslateModule } from '@ngx-translate/core';

import { Observable } from 'rxjs';

import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { UpdateMeetingModification } from '@/models/services/workshops/modification/writeModels/update-workshop-modification-model';
import { WorkshopModificationUpdateService } from '@/services/Services/meetings/workshop-modification-update.service';
import { ValidationMessagesComponent } from '../../../../../../../../shared/validation-message/validation-message.component';

@Component({
  selector: 'app-edit-name-modal',
  standalone: true,
  imports: [InputTextModule, ReactiveFormsModule, TranslateModule, ValidationMessagesComponent],
  templateUrl: './edit-name-modal.component.html',
  styleUrl: './edit-name-modal.component.scss',
})
export class EditNameModalComponent extends BasePopupComponent<UpdateMeetingModification> {
  // #region BasePopup Overrides
  override model!: UpdateMeetingModification;
  override form!: FormGroup;
  // #endregion

  // #region DI
  private readonly fb = inject(FormBuilder);
  private readonly updateService = inject(WorkshopModificationUpdateService);
  // #endregion

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: UpdateMeetingModification,
    public override dialogRef: MatDialogRef<EditNameModalComponent>
  ) {
    super();
  }

  // ---------------------------
  // Required by BasePopupComponent
  // ---------------------------

  override initPopup(): void {
    this.model = this.data;
  }

  override buildForm(): void {
    // the template only renders the name inputs, so the date/time controls of
    // the shared model form would keep the group permanently invalid
    const { nameAr, nameEn, shortName } = this.model.buildForm();
    this.form = this.fb.group({ nameAr, nameEn, shortName });
  }

  // #region control accessors for <app-validation-messages>
  get nameArControl() {
    return this.form.get('nameAr') as FormControl;
  }

  get nameEnControl() {
    return this.form.get('nameEn') as FormControl;
  }

  get shortNameControl() {
    return this.form.get('shortName') as FormControl;
  }
  // #endregion

  override beforeSave(): boolean {
    return this.form.valid;
  }

  override prepareModel(
    model: UpdateMeetingModification,
    form: FormGroup
  ): UpdateMeetingModification | Observable<UpdateMeetingModification> {
    const updated = new UpdateMeetingModification().clone<UpdateMeetingModification>(model);
    Object.assign(updated, form.value);
    return updated;
  }

  override saveFail(_error: Error): void {}

  override afterSave(updated: UpdateMeetingModification, dialogRef: MatDialogRef<any, any>) {
    this.update(updated, dialogRef);
  }

  saveName(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const updated = Object.assign(
      new UpdateMeetingModification().clone<UpdateMeetingModification>(this.model),
      this.form.value
    );

    this.update(updated, this.dialogRef);
  }

  private update(updated: UpdateMeetingModification, dialogRef: MatDialogRef<any, any>): void {
    // send the whole modification, the endpoint replaces the record
    this.updateService.updateWorkshopModification(updated.id, updated).subscribe({
      next: () => dialogRef.close(updated),
      error: (err) => console.error(err),
    });
  }
}
