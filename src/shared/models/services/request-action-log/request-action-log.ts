// request-action-log.model.ts
import { InterceptModel } from 'cast-response';
import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { RequestActionLogInterceptor } from '../../../../interceptors/services/request-action-log/request-action-log.interceptor';
import { RequestActionLogService } from '@/services/Services/request-action-log/request-action-log.service';
import { EnumValue } from '@/models/features/setting/enumValue';
import { RequestActionLogUserDto } from './request-action-log-user';

const { send, receive } = new RequestActionLogInterceptor();


@InterceptModel({ send, receive })
export class RequestActionLog extends BaseCrudModel<RequestActionLog, RequestActionLogService> {
  override $$__service_name__$$: string = 'RequestActionLogService';

  declare id: number;

  declare fkStatusId: number;
  declare creationDate: string;

  declare actionType: EnumValue | null;
  declare eventType: EnumValue | null;

  declare status: EnumValue | null;

  declare requestNumber: string;
  declare applicationNumber: string;
  declare creationUserRole: string;

  declare jsonValue: string;

  declare fkApplicantUserId: string;
  declare fkCreationUserId: string;

  declare creationUser: RequestActionLogUserDto | null;

  declare internalMessage: string;
  declare externalMessage: string;
  declare roleNameEn: string;
  declare roleNameAr: string;

  constructor() {
    super();
  }
}
