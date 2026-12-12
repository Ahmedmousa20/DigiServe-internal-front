import { SYSTEM_SETTING_OPTIONS } from '@/enums/system-setting-option';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';
import { HttpInterceptorFn } from '@angular/common/http';
import { ModelInterceptorContract } from 'cast-response';

export class SystemSettingInterceptor implements ModelInterceptorContract<SystemSetting> {

  receive(model: SystemSetting): SystemSetting {
    return model;
  }
  send(model: Partial<SystemSetting>): Partial<SystemSetting> {
    delete (model as any)['languageService'];
    delete model.serviceNameAr;
    delete model.serviceNameEn;
    return model;
  }
}
