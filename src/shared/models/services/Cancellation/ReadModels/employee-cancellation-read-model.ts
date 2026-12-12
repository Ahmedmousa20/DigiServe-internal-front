import { DeclarationsAndApprovalsComponent } from './../../../../../features/employees/pages/forum/shared/declarations-and-approvals/declarations-and-approvals.component';
import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InterceptModel } from 'cast-response';

import {
  receive,
  send,
} from '../../../../../interceptors/services/informative/informative.interceptor';
import { CancellationReadModel } from './cancellation-read-model';
import { CancellationBaseRequest } from './cancellation-base-request';
import { CancellationService } from '@/services/Services/meetings/cancellation/cancellation.Service';
import { ApplicantInboxRequestModel } from '../../workshops/new/WorkshopReadModel';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { RequestActionLog } from '../../request-action-log/request-action-log';

@InterceptModel({ send, receive })
export class EmployeeCancellationReadModel extends BaseCrudModel<
  EmployeeCancellationReadModel,
  CancellationService
> {
  $$__service_name__$$ = 'CancellationService';

  cancellationReadModel!: CancellationReadModel;
  baseRequest!: CancellationBaseRequest;
  inbox!: ApplicationInboxRequest;
  requestActionLogs!: RequestActionLog[];

  constructor() {
    super();
  }
}
