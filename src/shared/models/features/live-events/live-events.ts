import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LiveEventInterceptor } from '@/model-interceptors/live-events/live-event.interceptor';
import { FactoryService } from '@/services/factory-service';
import { LiveEventService } from '@/services/features/live-events/live-event.service';
import { LanguageService } from '@/services/shared/language.service';
import { InterceptModel } from 'cast-response';

const { send, receive } = new LiveEventInterceptor();

@InterceptModel({ send, receive })
export class LiveEvent extends BaseCrudModel<LiveEvent, LiveEventService> {
  override $$__service_name__$$: string = 'LiveEventService';
  declare requestNumber: string;
  declare applicationNumber: string;
  declare hostPlaceEn?: string;
  declare hostPlaceAr?: string;
  declare nameAr: string;
  declare nameEn: string;
  declare cityAr?: string;
  declare cityEn?: string;
  declare entityAr?: string;
  declare entityEn?: string;
  declare shortName: string;
  declare serviceNameAr: string;
  declare serviceNameEn: string;
  declare issueDate?: Date;
  declare dueDate?: Date;
  declare requestAssigneeName?: string;
  declare managerName?: string;
  declare timeProcessing: number;
  declare fkServiceId: number;
  declare processId: number;
  private languageService!: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  getEventName(): string {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.nameAr
      : this.nameEn;
  }
  getCityName(): string {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.cityAr!
      : this.cityEn!;
  }
  getHostPlaceName(): string {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.cityAr!
      : this.cityEn!;
  }
  getEntityName(): string {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.entityAr!
      : this.entityEn!;
  }

  getServiceName(): string {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.serviceNameAr!
      : this.serviceNameEn!;
  }
}
