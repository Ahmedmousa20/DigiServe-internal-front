import { ExceptionLog } from '@/models/features/setting/SystemSetting/exception-log';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginationInfo } from '@/models/shared/response/pagination-info';
import { ExceptionLogService } from '@/services/setting/exeption-log-service';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PaginatorModule } from 'primeng/paginator';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-exception-log',
  imports: [CommonModule, TableModule, TranslatePipe, PaginatorModule],
  templateUrl: './exception-log.component.html',
  styleUrl: './exception-log.component.scss',
})
export class ExceptionLogComponent {
  protected logService = inject(ExceptionLogService);
  logs: ExceptionLog[] = [];
  paginationInfo: PaginationInfo = new PaginationInfo();
  paginationParams: PaginationParams = new PaginationParams();

  first: number = 0;
  rows: number = 10;
  totalRecords = 0;

  loadLogs(page: number = 1) {
    this.paginationParams.pageNumber = page;
    this.paginationParams.pageSize = this.rows;

    this.logService.getExceptions(this.paginationParams).subscribe((res: any) => {
      this.logs = res.list;
      this.paginationInfo = res.paginationInfo;
    });
  }

  onPageChange(event: any) {
    const pageNumber = event.first / event.rows + 1;
    this.rows = event.rows;
    this.loadLogs(pageNumber);
  }

  ngOnInit() {
    this.loadLogs();
  }
}
