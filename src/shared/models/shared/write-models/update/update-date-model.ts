export interface UpdateServiceDateModel {
  issueAppointment: string | null;
  dueAppointment: string | null;
  issueDateGregorian: string | Date | null;
  dueDateGregorian: string | Date | null;
  issueDateHijri: string | Date | null;
  dueDateHijri: string | Date | null;
}
