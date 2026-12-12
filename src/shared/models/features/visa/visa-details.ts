import { LANGUAGE_ENUM } from "@/enums/language-enum";
import { FactoryService } from "@/services/factory-service";
import { LanguageService } from "@/services/shared/language.service";

export class VisaDetails {
	visaAttestationReadModel!: any;
	parentInbox!: any;
	inbox!: any;
	baseRequest!: any;

	private languageService?: LanguageService;

	constructor() {
		this.languageService = FactoryService.getService('LanguageService');
	}

	get applicationNumber(): string {
		return this.inbox?.applicationNumber ?? '—';
	}

	get creationDate(): Date | string | null {
		return this.inbox?.creationDate ?? null;
	}

	get parentApplicationNumber(): string {
		return this.parentInbox?.applicationNumber ?? '—';
	}

	get parentIssueDateGregorian(): Date | string | null {
		return this.parentInbox?.issueDateGregorian ?? null;
	}

	get shortName(): string {
		return this.inbox?.shortName ?? '—';
	}

	getServiceName(): string {
		return this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
			? this.inbox?.serviceNameAr
			: this.inbox?.serviceNameEn;
	}

	entityName(): string {
		return this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
			? this.inbox?.entityAr
			: this.inbox?.entityEn;
	}

	statusName(): string {
		return this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
			? this.inbox?.statusNameAr
			: this.inbox?.statusNameEn;
	}

	employeeName(): string {
		return this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
			? (this.inbox?.employeeNameAr ?? '-')
			: (this.inbox?.employeeNameEn ?? '-');
	}
}
