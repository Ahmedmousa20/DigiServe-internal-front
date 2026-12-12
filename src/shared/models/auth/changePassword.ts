import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';

export class ChangePassword {
  declare newPassword: string;
  declare confirmPassword: string;
  declare email: string;

  buildForm() {
    const { newPassword, confirmPassword, email } = this;
    return {
      newPassword: [newPassword, [Validators.required, CustomValidators.pattern('PASSWORD')]],
      confirmPassword: [confirmPassword, [Validators.required]],
      email: [email, []],
    };
  }
}
