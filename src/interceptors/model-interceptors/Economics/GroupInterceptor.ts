import { ModelInterceptorContract } from 'cast-response';
import { Group } from '@/models/features/Economic/Group';

export class GroupInterceptor implements ModelInterceptorContract<Group> {
  receive(model: Group): Group {
    return model;
  }
  send(model: Partial<Group>): Partial<Group> {
    delete (model as any)['languageService'];
    return model;
  }
}
