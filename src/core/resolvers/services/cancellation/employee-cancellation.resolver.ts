import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { EmployeeCancellationReadModel } from '@/models/services/Cancellation/ReadModels/employee-cancellation-read-model';
import { CancellationService } from '@/services/Services/meetings/cancellation/cancellation.Service';

export const employeeCancellationResolver: ResolveFn<EmployeeCancellationReadModel> = async (
  route
) => {
  const service = inject(CancellationService);

  const serviceId = Number(route.paramMap.get('serviceId'));
  const requestNumber = String(route.paramMap.get('requestNumber') ?? '');

  const data = await firstValueFrom(
    service.getEmployeeCancellationRequest(serviceId, requestNumber)
  );

  return data;
};
