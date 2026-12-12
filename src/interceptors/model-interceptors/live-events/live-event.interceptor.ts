import { LiveEvent } from '@/models/features/live-events/live-events';
import { HttpInterceptorFn } from '@angular/common/http';
import { ModelInterceptorContract } from 'cast-response';

export const liveEventInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
export class LiveEventInterceptor implements ModelInterceptorContract<LiveEvent> {
  receive(model: LiveEvent): LiveEvent {
    return model;
  }
  send(model: Partial<LiveEvent>): Partial<LiveEvent> {
    delete (model as any)['languageService'];
    return model;
  }
}
