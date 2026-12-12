import { debug } from 'node:console';
import { LINKED_ACCOUNT_REQUEST_STATUS } from '@/enums/linked-account-status';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ENTITY_TYPE_ENUM } from '../../core/enums/entity-type';

@Injectable({
  providedIn: 'root',
})
export class AccountRouterService {
  // #region injects
  router = inject(Router);

  // #region fields
  private readonly routeMap: Record<ENTITY_TYPE_ENUM, string> = {
    [ENTITY_TYPE_ENUM.COMPANY]: 'companies-account-details',
    [ENTITY_TYPE_ENUM.PERSONAL_COMPANY]: 'companies-account-details',
    // [ENTITY_TYPE_ENUM.CAPABILITIES_HEAD_QUARTER]: 'hosting-venues-registratiom-details',
    [ENTITY_TYPE_ENUM.GOVERNMENT_ORGANIZATION]: 'governmental-account-details',
    [ENTITY_TYPE_ENUM.SPEAKER]: 'speakers-registratiom-details',
    [ENTITY_TYPE_ENUM.HOSTING_VENUE]: 'hosting-venues-registratiom-details',
    [ENTITY_TYPE_ENUM.TRAINING_CENTER]: 'training-center-account-details',
    [ENTITY_TYPE_ENUM.PROFFESIONAL_SCIENTIFIC_HEALTH_ASSOCIATION]:
      'professional-scientific-account-details',
    [ENTITY_TYPE_ENUM.CHARITABLE_ORGANIZATION]: 'charitable-organization-account-details',
  };

  go(entityType: ENTITY_TYPE_ENUM, linkedAccountId: number): Promise<boolean> {
    const targetRoute = this.routeMap[entityType];
    if (!targetRoute) {
      throw new Error(`AccountRouterService: No route mapped for "${entityType}"`);
    }
    return this.router.navigate([`${targetRoute}/${linkedAccountId}`]);
  }
}
