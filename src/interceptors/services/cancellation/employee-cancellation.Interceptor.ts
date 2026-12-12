import { EmployeeCancellationReadModel } from '@/models/services/Cancellation/ReadModels/employee-cancellation-read-model';
import { ModelInterceptorContract } from 'cast-response';

export class EmployeeCancellationInterceptor
  implements ModelInterceptorContract<EmployeeCancellationReadModel>
{
  send(model: Partial<EmployeeCancellationReadModel>): Partial<EmployeeCancellationReadModel> {
    // remove any injected services / helpers if they exist on the model
    delete (model as any)['languageService'];
    delete (model as any)['urlService'];
    delete (model as any)['http'];

    return model;
  }

  receive(model: EmployeeCancellationReadModel): EmployeeCancellationReadModel {
    return model;
  }
}
  