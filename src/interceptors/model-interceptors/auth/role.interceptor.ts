import { Role } from '@/models/auth/Role/Role';
import { ModelInterceptorContract } from 'cast-response';

export class RoleInterceptor implements ModelInterceptorContract<Role> {
  receive(model: Role): Role {
    // Here you can modify the model after receiving it from the server
    return model;
  }
  send(model: Partial<Role>): Partial<Role> {
    delete (model as any)['languageService'];
    return model;
  }
}
