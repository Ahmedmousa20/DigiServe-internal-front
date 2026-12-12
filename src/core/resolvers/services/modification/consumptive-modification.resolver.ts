import { ConsumptiveModificationService } from '@/services/features/exhibition/consumptive/consumptive-modification/consumptive-modification-service';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';
import { SystemSettingService } from '@/services/setting/system-setting.service';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { forkJoin } from 'rxjs';

export interface ConsumptiveModificationResolverData {
  modificationData: any;
  consumptiveSettings: SystemSetting[];
}

export const ConsumptiveModificationResolver: ResolveFn<ConsumptiveModificationResolverData> = (
  route
) => {
  const consumptiveModificationService = inject(ConsumptiveModificationService);
  const systemSettingService = inject(SystemSettingService);
  const requestNumber = route.paramMap.get('requestNumber');

  return forkJoin({
    modificationData:
      consumptiveModificationService.getConsumptiveModificationDetailsByRequestNumber(
        requestNumber?.toString() ?? ''
      ),
    consumptiveSettings: systemSettingService.getSystemSettingsByTypeId(
      SERVICE_TYPE_ENUM.CONSUMPTIVE
    ),
  });
};
