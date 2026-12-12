// src/services/core/role-normalizer.service.ts
import { Injectable } from '@angular/core';
import { ROLES_ENUM } from '@/enums/roles-enum';

@Injectable({
  providedIn: 'root',
})
export class RoleNormalizerService {
  normalize(roles: unknown): ROLES_ENUM[] {
    if (!Array.isArray(roles)) return [];

    return roles.filter(this.isValidRole);
  }

  private isValidRole(role: unknown): role is ROLES_ENUM {
    return Object.values(ROLES_ENUM).includes(role as ROLES_ENUM);
  }
}
