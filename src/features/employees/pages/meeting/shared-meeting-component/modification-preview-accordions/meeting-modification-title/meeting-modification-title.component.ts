import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CookieService } from '@/services/shared/cookie.service';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-meeting-modification-title',
  imports: [TranslatePipe, AccordionModule, TableModule, CommonModule],
  templateUrl: './meeting-modification-title.component.html',
  styleUrl: './meeting-modification-title.component.scss',
})
export class MeetingModificationTitleComponent {
  @Input() data: any | null = null;
  @Output() edit = new EventEmitter<void>();
  permissionService = inject(InboxPermissionService);
  cookieService = inject(CookieService);

  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.data?.applicationInbox,
      this.cookieService.getUserRole() ?? []
    );
  }

  onEditClick() {
    this.edit.emit();
  }
}
