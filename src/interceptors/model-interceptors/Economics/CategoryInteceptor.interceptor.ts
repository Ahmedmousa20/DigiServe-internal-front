import { ModelInterceptorContract } from 'cast-response';
import { Category } from '@/models/features/Economic/categories/categorie';

export class CategoryInterceptor implements ModelInterceptorContract<Category> {
  receive(model: Category): Category {
    return model;
  }
  send(model: Partial<Category>): Partial<Category> {
    delete (model as any)['languageService'];
    return model;
  }
}
