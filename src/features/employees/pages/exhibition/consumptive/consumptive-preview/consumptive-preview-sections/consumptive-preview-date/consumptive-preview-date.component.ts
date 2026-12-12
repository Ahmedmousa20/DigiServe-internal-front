import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CookieService } from '@/services/shared/cookie.service';
import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { TableModule } from 'primeng/table';
import { Time12hPipe } from '../../../../../../../../shared/pipes/appointment-12h.pipe';

@Component({
  selector: 'app-consumptive-preview-date',
  imports: [TranslatePipe, DatePipe, CommonModule, TableModule, Time12hPipe],
  templateUrl: './consumptive-preview-date.component.html',
  styleUrl: './consumptive-preview-date.component.scss',
})
export class ConsumptivePreviewDateComponent {
  @Input() data: any | null = null;
  @Input() inbox: any | null = null;
  @Output() edit = new EventEmitter<void>();
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  onEditClick() {
    this.edit.emit();
  }

  canDecide(): boolean {
    return this.permissionService.canDecide(this.inbox, this.cookieService.getUserRole() ?? []);
  }
}
