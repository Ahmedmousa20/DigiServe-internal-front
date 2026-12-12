import { Status } from '@/models/status/Status';
import { EntityTypeReadModel } from './entity-type-read-model';

export interface ReadLinkedAccountModel {
  id: number;
  requestId: string;
  entityType: EntityTypeReadModel;
  status: Status;
  requestNumber: string;

  nameAr: string;
  nameEn: string;
  phoneNumber: string;
}
