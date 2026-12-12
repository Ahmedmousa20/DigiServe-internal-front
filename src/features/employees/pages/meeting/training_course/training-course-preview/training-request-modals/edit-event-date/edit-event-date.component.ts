import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { DatePicker } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
@Component({
  selector: 'app-edit-event-date',
  imports: [FormsModule, DatePicker, TableModule],
  templateUrl: './edit-event-date.component.html',
  styleUrl: './edit-event-date.component.scss'
})
export class EditEventDateComponent {
  showDetails: boolean = false;
  attendance: any[] = [];
  ngOnInit(): void {
    this.attendance = [{}];
  }
}
