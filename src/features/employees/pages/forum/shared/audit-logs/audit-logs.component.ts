import { Component } from '@angular/core';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-audit-logs',
  imports: [DatePickerModule, InputTextModule, SelectModule, TableModule],
  templateUrl: './audit-logs.component.html',
  styleUrl: './audit-logs.component.scss'
})
export class AuditLogsComponent {
  attendance: any[] = [];

  ngOnInit() {
    this.attendance = [{}];
  }
}
