import { ApplicantionInboxRequestEvent } from '@/models/services/applicantionInbox-request-event';

export class ApplicationInboxRequestFeesPaid extends ApplicantionInboxRequestEvent {
  fees!: number;
}
