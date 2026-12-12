import { Observable } from "rxjs";
import { ReplyMessage } from "@/models/shared/ReplyMessage ";
import { CastResponseContainer } from "cast-response";
import { Injectable } from "@angular/core";
import { BaseCrudService } from "@/abstracts/base-crud-service";
import { HttpClient, HttpParams } from "@angular/common/http";
import { inject } from "@angular/core";
import { UrlService } from "../url.service";

@Injectable({
  providedIn: 'root'
})
export class ReplyMessageService {
  protected http = inject(HttpClient);
  protected urlService = inject(UrlService);

  getUrlSegment(): string {
    return this.urlService.URLS.REPLY_MESSAGE;
  }

  reply(requestNumber: string, externalMessage: string): Observable<ReplyMessage> {
    const params = new HttpParams()
      .set('requestNumber', requestNumber)
      .set('externalMessage', externalMessage);

    return this.http
      .post<ReplyMessage>(`${this.getUrlSegment()}`, {
        requestNumber,
        externalMessage,
      }, { withCredentials: true });
  }
}