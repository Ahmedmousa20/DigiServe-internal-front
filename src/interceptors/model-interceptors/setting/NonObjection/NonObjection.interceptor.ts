import { NonObjection } from '@/models/features/setting/NonObjection/NonObjection';
import { ModelInterceptorContract } from 'cast-response';

export class NonObjectionInterceptor implements ModelInterceptorContract<NonObjection> {
  send(model: Partial<NonObjection>): Partial<NonObjection> {
    delete (model as any)['languageService'];
    return model;
  }
  receive(model: NonObjection): NonObjection {
    return model;
  }
}
