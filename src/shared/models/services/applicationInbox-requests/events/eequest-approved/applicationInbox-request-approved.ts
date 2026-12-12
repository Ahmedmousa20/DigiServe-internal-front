import { ApplicantionInboxRequestEvent } from '@/models/services/applicantionInbox-request-event';

export class ApplicationInboxRequestAssignedToEmployee extends ApplicantionInboxRequestEvent {
  assignedUserId!: string;
}
