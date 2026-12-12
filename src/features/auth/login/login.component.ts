import { PasswordModule } from 'primeng/password';
import { InputTextModule } from 'primeng/inputtext';
import { Component, inject, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '@/services/auth/auth.service';
import { Router, RouterModule } from '@angular/router';
import { LocalStorageService } from '@/services/shared/local-storage.service';
import { LOCALSTORAGE_ENUM } from '@/enums/local-storage-enum';
import { debug } from 'node:console';
import { RolesComponent } from '@/features/admin/Roles/roles/users/roles.component';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { CookieService } from '@/services/shared/cookie.service';
import { COOKIE_ENUM } from '@/enums/cookie-enum';
import { SingleResponseData } from '@/models/shared/response/single-response-data';
import { AuthModel } from '@/models/auth/auth-model';
import { LoginModel } from '@/models/auth/login-user';
import { AlertService } from '@/services/shared/alert.service';

@Component({
  selector: 'app-login',
  imports: [InputTextModule, ReactiveFormsModule, TranslatePipe, RouterModule, PasswordModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  declare loginForm: FormGroup;
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  cookieService = inject(CookieService);
  // auth.service.ts
  private userPrivileges: number[] = [];
  alertService = inject(AlertService);
  setPrivileges(privileges: any[]) {
    this.userPrivileges = privileges.map((p) => p.fkPrivilegeId);
  }

  hasPrivilege(privilegeId: number): boolean {
    return this.userPrivileges.includes(privilegeId);
  }

  get usernameControl() {
    return this.loginForm.get('username');
  }

  get passwordControl() {
    return this.loginForm.get('password');
  }

  SetLastTimeOfCurrentUser(LastTime: any) {
    localStorage.setItem('lockoutEnd', LastTime);
  }
  localStorageService = inject(LocalStorageService);
  ngOnInit() {
    this.buildForm();
  }

  buildForm() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, password } = this.loginForm.value;
    const loginModel: LoginModel = { userName: username, password, linkedAccountId: null };

    this.authService.login(loginModel).subscribe({
      next: (response: SingleResponseData<AuthModel>) => {
        if (!response.error) {
          if (response.data?.isAuthenticated) {
            const user = this.cookieService.getCookie(COOKIE_ENUM.USER_DATA);
            this.authService.setUser(user);
            this.localStorageService.set(LOCALSTORAGE_ENUM.FULLNAME, response.data.fullName);
            this.localStorageService.set(LOCALSTORAGE_ENUM.FULLNAME_AR, response.data.fullNameAr);
            this.localStorageService.set(LOCALSTORAGE_ENUM.ROLES, response.data.roles);
            this.SetLastTimeOfCurrentUser(response.data.lockoutEnd);
            //  this.authService.setPrivileges(response.data.privileges);
            // localStorage.setItem(
            //   'userPrivileges',
            //   JSON.stringify(
            //     result.data.privileges.map((p: { fkPrivilegeId: number }) => p.fkPrivilegeId)
            //   )
            // );

            if (ROLES_ENUM.ADMINISTRATOR == response.data.roleId)
              this.router.navigate(['admin-home']);
            else this.router.navigate(['officer-home']);
          } else this.router.navigate(['401']);
        }
      },
      error: (error) => {
        // this.errorMessage = error?.message || 'حدث خطأ أثناء تسجيل الدخول، حاول مرة أخرى.';
        this.alertService.showErrorMessage({
          messages: ['COMMON.' + (error?.error?.error?.messageKey || error?.messageKey)],
        });
      },
    });
  }
}
