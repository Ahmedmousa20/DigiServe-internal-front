import { DICISION_ENUM } from '@/enums/Decision ';
import { ReplyMessage } from './ReplyMessage ';

export class TakeDecision {
  declare requestNumber: string | undefined;
  declare decision: DICISION_ENUM;
  declare upgradeToManager: boolean;
  declare finalDecision: boolean;
  declare message: ReplyMessage;
}
