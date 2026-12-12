import { MODE_OF_ROUTES_ENUM } from '@/enums/mode-of-routes-enum';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';
import { Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class SystemSettingHelperService {
  private EVENT_SETTINGS_KEY: Record<string, string> = {
    seminar: 'seminarSettings',
    accompanyingCommercial: 'accompanyingCommercialSettings',
    accompanyingConsumptive: 'accompanyingConsumptiveSettings',
    consumptive: 'consumptiveSettings',
    conference: 'conferenceSettings',
    forum: 'forumSettings',
    gathering: 'gatheringSettings',
    workshop: 'workshopSettings',
    lecture: 'lectureSettings',
    internship: 'internshipSettings',
  };

  getSystemSettingsResolverData(route: ActivatedRoute): SystemSetting[] {
    const data = route.snapshot.data?.['list'];
    const eventType = route.snapshot.data?.['eventType'];

    if (!data || !eventType) return [];

    const key = this.EVENT_SETTINGS_KEY[eventType];

    return data?.[key] ?? [];
  }
  getExistingRouteName(route: ActivatedRoute) {
    return route.snapshot.data?.['eventType'];
  }

  // check if mode is update
  checkIfModeIsUpdate(route: ActivatedRoute): boolean {
    return route.snapshot.data?.['mode'] === MODE_OF_ROUTES_ENUM.UPDATE;
  }
}
