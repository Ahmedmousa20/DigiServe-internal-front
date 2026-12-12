import { Company } from '@/models/features/orders/linked-account/company/company';
import { ModelInterceptorContract } from 'cast-response';

export class CompanyInterceptor implements ModelInterceptorContract<Company> {
  /**
   * Called before sending data to the backend (e.g., create/update)
   */
  send(model: Partial<Company>): Partial<Company> {
    // Remove any client-only properties
    delete (model as any)['languageService'];
    return model;
  }

  /**
   * Called after receiving data from the backend (e.g., API responses)
   */
  receive(model: Company): Company {
    return model;
  }
}
