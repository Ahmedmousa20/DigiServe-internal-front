import { BaseCrudModel } from "@/abstracts/base-crud-model";
import { LANGUAGE_ENUM } from "@/enums/language-enum";
import { FactoryService } from "@/services/factory-service";
import { EntityTypeService } from "@/services/setting/entity-type.service";
import { LanguageService } from "@/services/shared/language.service";
import { InterceptModel } from "cast-response";
import { entityTypeInterceptor } from "../../../../../interceptors/setting/entity-type.interceptor";

const { send, receive } = new entityTypeInterceptor();

@InterceptModel({ send, receive })
export class EntityType extends BaseCrudModel<EntityType, EntityTypeService> {
    override $$__service_name__$$: string = 'EntityTypeService';
    declare nameAr: string;
    declare name: string;
    declare link: string;
    declare isActive: boolean;
    private languageService?: LanguageService;

    constructor() {
        super();
        this.languageService = FactoryService.getService('LanguageService');
    }

    getName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
        ? this.name
        : this.nameAr;
    }


}
