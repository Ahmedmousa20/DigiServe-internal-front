import { EconomicSection } from '@/models/features/economic-classification/economic-section';
import { WriteSpeakerEventModel } from '../write-models/write-speaker-event-model';
import { Category } from '@/models/features/Economic/categories/categorie';
import { Service } from '@/model-interceptors/master/service';
import { LookupModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { Group } from '@/models/features/Economic/Group';

export interface ReadSpeakerEventModel extends WriteSpeakerEventModel {
  /** القسم */
  economicSection?: EconomicSection | null;

  /** المجموعة */
  classificationGroup?: Group | null;

  /** الفئة */
  category?: Category | null;

  /** نوع الفعالية */
  service?: Service | null;

  /** دولة انعقاد الفعالية */
  city?: LookupModel | null;
}
