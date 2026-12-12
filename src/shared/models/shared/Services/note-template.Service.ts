import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { NoteTemplate } from '../NoteTemplate ';


@CastResponseContainer({
  $default: {
    model: () => NoteTemplate,
  },
  $pagination: {
    model: () => PaginatedList<NoteTemplate>,
    unwrap: 'data',
    shape: { 'list.*': () => NoteTemplate },
  },
})
@Injectable({
  providedIn: 'root',
})
export class NoteTemplateService extends BaseCrudService<NoteTemplate> {
  override serviceName = 'NoteTemplateService';

  override getUrlSegment(): string {
    return this.urlService.URLS.NOTE_TEMPLATE;
  }
}
