import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { FactoryService } from '@/services/factory-service';
import { LanguageService } from '@/services/shared/language.service';

export class EntityType {
  FkEntityTypeId: number = 0;
}

export class SubServices {
  declare nameAr: string;
  declare nameEn: string;
  declare descriptionAr: string;
  declare description: string;
  declare isActive: string;
  declare icon: string;
  declare serviceEntityTypes: EntityType;
}

export class Service {
  declare nameAr: string;
  declare name: string;
  declare descriptionAr: string;
  declare description: string;
  declare isActive: string;
  declare icon: string;
  declare parentServiceId: number;
  declare parentServiceName: string;
  declare subServices: SubServices;
  declare serviceEntityTypes: EntityType;
}
