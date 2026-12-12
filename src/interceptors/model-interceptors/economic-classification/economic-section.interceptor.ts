import { EconomicSection } from '@/models/features/economic-classification/economic-section';
import { HttpInterceptorFn } from '@angular/common/http';
import { ModelInterceptorContract } from 'cast-response';

export const economicSectionInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
export class EconomicSectionInterceptor implements ModelInterceptorContract<EconomicSection> {
  receive(model: EconomicSection): EconomicSection {
    return model;
  }
  send(model: Partial<EconomicSection>): Partial<EconomicSection> {
    delete (model as any)['languageService'];
    return model;
  }
}