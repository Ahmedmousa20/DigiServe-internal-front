import { InterceptModel } from 'cast-response';
import {
  receive,
  send,
} from '../../../../../interceptors/services/informative/informative.interceptor';
import { Invoice } from '@/models/payment/invoice';
import { userProfile } from '@/models/features/Login/Profile';
import { RequestActionLog } from '../../request-action-log/request-action-log';

@InterceptModel({ send, receive })
export class CancellationReadModel {
  // TransactionEntityBase
  id!: number;
  creationDate!: string;
  creationUserId!: number | null;
  lastUpdateDate!: string | null;
  lastUpdateUserId!: number | null;
  creationUser!: userProfile;
  lastUpdateUser!: any | null;
  parentRequestNumber!: string | null;
  applicationNumber!: string;
  // Base cancellation
  requestNumber!: string;

  cancellationReason!: string;
  attachementUrl!: string | null;

  requestType!: string | null;
  requestTypeAr!: string | null;

  status!: string | null;
  statusAr!: string | null;
  entityName!: string | null;
  entityNameAr!: string | null;

  city!: string | null;
  cityAr!: string | null;

  assigneeName!: string | null;
  assigneeNameAr!: string | null;

  // Popup fields returned from backend
  applicantNameAr!: string | null;
  applicantName!: string | null;

  applicantNationalId!: string | null;
  applicantBirthDate!: string | Date | null;

  applicantEmail!: string | null;
  applicantPhoneNumber!: string | null;

  applicantNationalityAr!: string | null;
  applicantNationality!: string | null;

  applicantGenderAr!: string | null;
  applicantGender!: string | null;

  applicantRegionAr!: string | null;
  applicantRegion!: string | null;

  applicantCityAr!: string | null;
  applicantCity!: string | null;

  applicantEducationLevelAr!: string | null;
  applicantEducationLevel!: string | null;


  declare invoice: Invoice[] | null;
  declare requestActionLogs: RequestActionLog[];
}
