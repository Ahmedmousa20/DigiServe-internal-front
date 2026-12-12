import { Visa } from '@/models/features/visa/visa';
import { ModelInterceptorContract } from 'cast-response';
export class VisaInterceptor
    implements ModelInterceptorContract<Visa> {
    receive(model: Visa): Visa {
        return model;
    }
    send(model: Partial<Visa>): Partial<Visa> {
        delete (model as any)['languageService'];
        return model;
    }
}
