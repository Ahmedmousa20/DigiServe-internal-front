/**
 * صف من سجل الطلبات الخاص بالمقر
 * ApplicationInboxRequest/location/{locationId}
 */
export interface LocationRequestModel {
  applicationNumber: string;
  creationDate: string;
  nameAr: string | null;
  nameEn: string | null;
  issueDateGregorian: string | null;
  dueDateGregorian: string | null;
  dueAppointment: string | null;
  issueAppointment: string | null;
  entityAr: string | null;
  entityEn: string | null;
  serviceNameAr: string | null;
  serviceNameEn: string | null;
  statusNameAr: string | null;
  statusNameEn: string | null;
  fkStatusId: number;
}
