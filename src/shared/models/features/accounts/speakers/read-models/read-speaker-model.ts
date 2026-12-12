import { ReadSpeakerEventModel } from './read-speaker-event-model';
import { WriteSpeakerModel } from '../write-models/write-speaker-model';
import { LookupModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { ReadLinkedAccountModel } from '../../linked-account-read-model';

export interface ReadSpeakerModel extends WriteSpeakerModel {
  userProfileId: number;
  fkLinkedAccountId: number;

  creationDate: Date;

  /** الجنسية */
  nationality?: LookupModel | null;

  /** الجنس */
  gender?: LookupModel | null;

  /** مستوي التعليم */
  educationLevel?: LookupModel | null;

  /** المدينة */
  city?: LookupModel | null;

  /** المنطقة */
  region?: LookupModel | null;

  /** بلد الاقامة */
  residenceCountry?: LookupModel | null;

  speakerEvents: ReadSpeakerEventModel[];

  linkedAccount: ReadLinkedAccountModel;
}
