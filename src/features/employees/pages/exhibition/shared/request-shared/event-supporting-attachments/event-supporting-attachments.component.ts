import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-event-supporting-attachments',
  imports: [TableModule],
  templateUrl: './event-supporting-attachments.component.html',
  styleUrl: './event-supporting-attachments.component.scss'
})
export class EventSupportingAttachmentsComponent {
  attendance: any[] = [];

  ngOnInit() {
    this.attendance = [{}];
  }
}
