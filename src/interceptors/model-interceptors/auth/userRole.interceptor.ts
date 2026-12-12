import { UserRole } from '@/models/auth/User/UserRole';
import { ModelInterceptorContract } from 'cast-response';

export class UserRoleInterceptor implements ModelInterceptorContract<UserRole> {
  receive(model: UserRole): UserRole {
    // Here you can modify the model after receiving it from the server
    return model;
  }
  send(model: Partial<UserRole>): Partial<UserRole> {
    delete (model as any)['languageService'];
    return model;
  }
}
