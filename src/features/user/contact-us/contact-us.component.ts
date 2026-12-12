import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { MenuItem } from 'primeng/api';
import { Select } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { ContactUs } from '@/models/features/lookups/contact-us/contact-us';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { LookupService } from '@/services/lookups/Lookup/lookup.service';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ContactUsService } from '@/services/lookups/contact-us.service';
import { TranslatePipe } from '@ngx-translate/core';
import { AuthService } from '@/services/auth/auth.service';
import { AlertService } from '@/services/shared/alert.service';
import { ValidationMessagesComponent } from '../../../shared/validation-message/validation-message.component';
import { CookieService } from '@/services/shared/cookie.service';
import { COOKIE_ENUM } from '@/enums/cookie-enum';

@Component({
  selector: 'app-contact-us',
  imports: [
    PageBreadcrumbComponent,
    CommonModule,
    Select,
    TextareaModule,
    ReactiveFormsModule,
    TranslatePipe,
    ValidationMessagesComponent,
  ],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss',
  providers: [],
})
export class ContactUsComponent {
  //#region variables
  form!: FormGroup;
  breadcrumbs: MenuItem[] = [{ label: 'CONTACT_US.PAGE_TITLE' }];
  model: ContactUs = new ContactUs();
  contactTypes: Lookup[] = [];
  user: any;

  //#endregion

  //#region injects
  fb = inject(FormBuilder);
  lookupService = inject(LookupService);
  service = inject(ContactUsService);
  languageService = inject(LanguageService);
  authService = inject(AuthService);
  alertService = inject(AlertService);
  private cookieService = inject(CookieService);

  //#endregion

  //#region ControlName
  get fkLookupIdControl() {
    return this.form.get('fkLookupId') as FormControl;
  }

  get contactReasonControl() {
    return this.form.get('contactReason') as FormControl;
  }
  //#endregion
  ngOnInit() {
    this.buildForm();
    this.lookups();
    this.CurrentUser();
  }

  CurrentUser() {
    this.user = this.cookieService.getCookie(COOKIE_ENUM.USER_DATA);
  }

  save() {
    this.model.save().subscribe((res) => {
      const successObject = { messages: ['COMMON.SENT_SUCCESSFULLY'] };
      this.alertService.showSuccessMessage(successObject);
      this.resetForm();
    });
  }

  buildForm() {
    this.form = this.fb.group(this.model.buildForm());
  }

  lookups() {
    this.lookupService.GetLookupByLookupTypeId(LOOKUP_TYPE_ENUM.CONTACT_TYPE).subscribe((res) => {
      this.contactTypes = res;
    });
  }

  getPropertyName() {
    return this.isArabic() ? 'lookupAr' : 'lookupEn';
  }

  prepareModel() {
    if (this.form.invalid) return;
    this.model = Object.assign(this.model, { ...this.form.value });
    this.save();
  }

  getUserName() {
    return this.isArabic() ? this.user.fullNameAr : this.user.fullNameEn;
  }

  resetForm() {
    this.form.reset();
  }

  //#region helpers
  private isArabic() {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC;
  }
  //#endregion
}
