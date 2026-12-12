import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { contactUsInterceptor } from '@/model-interceptors/lookups/contact-us.interceptor';
import { ContactUsService } from '@/services/lookups/contact-us.service';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

const { send, receive } = new contactUsInterceptor();

@InterceptModel({ send, receive })
export class ContactUs extends BaseCrudModel<ContactUs, ContactUsService> {
  declare contactReason: string;
  declare fkLookupId: number;
  override $$__service_name__$$: string = 'ContactUsService';

  
  buildForm() {
    const { contactReason, fkLookupId } = this;
    return {
      contactReason: [contactReason, [Validators.required]],
      fkLookupId: [fkLookupId, [Validators.required]],
    };
  }
}
