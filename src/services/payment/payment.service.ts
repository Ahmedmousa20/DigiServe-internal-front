import { BaseCrudService } from '@/abstracts/base-crud-service';
import { EXPIRED_INVOICE_SEARCH_BY_ENUM } from '@/enums/expired-invoice-search-by-enum';
import { Invoice } from '@/models/payment/invoice';
import { InvoiceDetails } from '@/models/payment/invoice-details';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ResponseData } from '@/models/shared/response/response-data';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';
import { map, Observable } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => Invoice,
  },
  $pagination: {
    model: () => PaginatedList<Invoice>,
    unwrap: 'data',
    shape: { 'list.*': () => Invoice },
  },
})
@Injectable({
  providedIn: 'root',
})
export class InvoiceService extends BaseCrudService<Invoice> {
  override serviceName: string = 'InvoiceService';

  override getUrlSegment(): string {
    return this.urlService.URLS.INVOICE;
  }

  createInvoiceForLinkedAccount(linkedAccountId: number): Observable<any> {
    return this.http.post(`${this.getUrlSegment()}/${linkedAccountId}`, null, {
      withCredentials: true,
    });
  }

  /**
   * Latest invoice of a request closed for an expired payment invoice (the one that can be
   * extended) - null when there is no such invoice.
   */
  getExpiredInvoice(
    searchBy: EXPIRED_INVOICE_SEARCH_BY_ENUM,
    value: string
  ): Observable<InvoiceDetails | null> {
    return this.http
      .get<ResponseData<InvoiceDetails | null>>(`${this.getUrlSegment()}/expired`, {
        params: new HttpParams().set('searchBy', searchBy).set('value', value),
        withCredentials: true,
      })
      .pipe(map((response) => response.data));
  }

  /** Extends an expired invoice and returns the new invoice created for the same request. */
  renewInvoice(invoiceId: number): Observable<InvoiceDetails> {
    return this.http
      .post<ResponseData<InvoiceDetails>>(`${this.getUrlSegment()}/${invoiceId}/renew`, null, {
        withCredentials: true,
      })
      .pipe(map((response) => response.data));
  }
}
