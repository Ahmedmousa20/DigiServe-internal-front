import { ContactUs } from '@/models/features/lookups/contact-us/contact-us';
import { HttpInterceptorFn } from '@angular/common/http';
import { ModelInterceptorContract } from 'cast-response';

export class contactUsInterceptor implements ModelInterceptorContract<ContactUs> {
  send(model: Partial<ContactUs>): Partial<ContactUs> {
    delete (model as any)['languageService'];
    return model;
  }
  receive(model: ContactUs): ContactUs {
    return model;
  }

};
