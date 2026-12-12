import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CookieService } from '@/services/shared/cookie.service';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-metting-modification-date',
  imports: [TranslatePipe, AccordionModule, TableModule, CommonModule],
  templateUrl: './metting-modification-date.component.html',
  styleUrl: './metting-modification-date.component.scss',
})
export class MettingModificationDateComponent {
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
