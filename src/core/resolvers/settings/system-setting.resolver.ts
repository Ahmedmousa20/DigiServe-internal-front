import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { SystemSettingService } from '@/services/setting/system-setting.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const systemSettingResolver: ResolveFn<PaginatedList<SystemSetting>> = () => {
  const systemSettingService = inject(SystemSettingService);
  return systemSettingService.loadPaginated(new PaginationParams());
};
