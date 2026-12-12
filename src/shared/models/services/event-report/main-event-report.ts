import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { EventReportInterceptor } from '../../../../interceptors/event-report/event-report.interceptor';
import { CustomValidators } from '@/validators/custom-validators';

const { send, receive } = new EventReportInterceptor();

@InterceptModel({ send, receive })
export class MainEventReport {
  // override $$__service_name__$$: string = 'EventReportService';
  requestNumber?: string;
  applicationNumber?: string;
  localAttendees?: number;
  internationalAttendees?: number;
  participatingCountries?: number;
  serviceId?: number;
  activities?: string;
  notes?: string;
  challenges?: string;
  facebookAccountLink?: string;
  xAccountLink?: string;
  linkedenAccountLink?: string;
  youtubeAccountLink?: string;

  constructor() {
    // super();
  }

  buildForm() {
    const model = this;

    return {
      controls: {
        requestNumber: [model?.requestNumber, [Validators.required]],
        applicationNumber: [model?.applicationNumber, [Validators.required]],
        localAttendees: [model?.localAttendees, [Validators.required]],
        internationalAttendees: [model?.internationalAttendees, [Validators.required]],
        participatingCountries: [model?.participatingCountries, [Validators.required]],
        serviceId: [model?.serviceId, [Validators.required]],
        activities: [model?.activities, [Validators.required]],
        notes: [model?.notes, [Validators.required]],
        challenges: [model?.challenges, [Validators.required]],
        facebookAccountLink: [
          model?.facebookAccountLink,
          [CustomValidators.pattern('INVALID_URL')],
        ],
        xAccountLink: [model?.xAccountLink, [CustomValidators.pattern('INVALID_URL')]],
        linkedenAccountLink: [
          model?.linkedenAccountLink,
          [CustomValidators.pattern('INVALID_URL')],
        ],
        youtubeAccountLink: [model?.youtubeAccountLink, [CustomValidators.pattern('INVALID_URL')]],
      },
    };
  }
}
