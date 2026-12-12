import { InformativeModification } from '@/models/features/exhibition/informative-modification/informative-modifiction';
import { dateToTimeOnlyString } from '@/utils/general-helper';
import { ModelInterceptorContract } from 'cast-response';

export class InformativeModificationInterceptor
  implements ModelInterceptorContract<InformativeModification>
{
  receive(model: InformativeModification): InformativeModification {
    model.serviceNameAr =
      model.service?.nameAr ?? '';
    model.serviceNameEn =
      model.service?.name ?? '';
    return model;
  }

  send(model: Partial<InformativeModification>): Partial<InformativeModification> {
    const payload: any = structuredClone(model);

    /* -----------------------------------------
     * 1️⃣ Convert time fields to HH:mm:ss
     * ----------------------------------------- */

    const d =
      payload.informativeModificationModel?.informativeDateModel ?? payload.informativeDateModel;

    if (d) {
      if (d.issueDate instanceof Date) d.issueDate = d.issueDate.toISOString();
      if (d.dueDate instanceof Date) d.dueDate = d.dueDate.toISOString();

      if (d.timeFrom instanceof Date) {
        d.timeFrom = dateToTimeOnlyString(d.timeFrom);
      }
      if (d.timeTo instanceof Date) {
        d.timeTo = dateToTimeOnlyString(d.timeTo);
      }
    }

    /* -----------------------------------------
     * 2️⃣ Remove unwanted root fields
     * ----------------------------------------- */

    [
      'informativeId',
      'nameAr',
      'nameEn',
      'serviceNameAr',
      'serviceNameEn',
      'fkServiceId',
      'informativePlaceModel',
      'informativeDateModel',
      'requestNumber',
      'id',
      'creationUser',
      'service',
      'assigneeName',
      'assigneeNameAr',
      'invoice',
      '$$__service_name__$$',
    ].forEach((key) => delete payload[key]);

    /* -----------------------------------------
     * 3️⃣ Remove nested frontend-only fields
     * ----------------------------------------- */

    const deepDeleteKey = (obj: any, key: string) => {
      if (!obj || typeof obj !== 'object') return;
      if (key in obj) delete obj[key];
      for (const v of Object.values(obj)) {
        if (v && typeof v === 'object') deepDeleteKey(v, key);
      }
    };

    [
      'languageService',
      'dueDateHijri',
      'issueDateHijri',
      'modifyDate',
      'modifyPlace',
      'siteClassification',
      'municipalLicense',
      'informativeDate',
      'informativePlace',
      'creationUser',
      'service',
      'assigneeName',
      'assigneeNameAr',
      'invoice',
      '$$__service_name__$$',
    ].forEach((key) => deepDeleteKey(payload, key));

    return payload;
  }
}
