export abstract class ApplicantionInboxRequestEvent {
  requestNumber!: string;
  fkStatusId!: number;
  fkServiceId!: number;
  actorUserId!: string;
  role!: string;
  applicantUserId!: string;
  externalMessage: string | null = null;
  internalMessage: string | null = null;
}
