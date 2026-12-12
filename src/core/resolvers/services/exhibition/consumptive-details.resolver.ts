import { Consumptive } from '@/models/features/exhibition/consumptive/consumptive';
import { ConsumptiveService } from '@/services/features/exhibition/consumptive/consumptive.service';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';
import { SystemSettingService } from '@/services/setting/system-setting.service';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { forkJoin } from 'rxjs';

export interface ConsumptiveDetailsResolverData {
  consumptiveData: Consumptive;
  consumptiveSettings: SystemSetting[];
}

export const consumptiveDetailsResolver: ResolveFn<ConsumptiveDetailsResolverData> = (route) => {
  const consumptiveService = inject(ConsumptiveService);
  const systemSettingService = inject(SystemSettingService);
  const requestNumber = route.paramMap.get('requestNumber');

  return forkJoin({
    consumptiveData: consumptiveService.getDetailsByRequestNumber(requestNumber?.toString() ?? ''),
    consumptiveSettings: systemSettingService.getSystemSettingsByTypeId(
      SERVICE_TYPE_ENUM.CONSUMPTIVE
    ),
  });
};
