import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { DatePicker } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
@Component({
  selector: 'app-edit-date-modal',
  imports: [FormsModule, DatePicker, TableModule],
  templateUrl: './edit-date-modal.component.html',
  styleUrl: './edit-date-modal.component.scss',
})
export class EditDateModalComponent {
  showDetails: boolean = false;
  attendance: any[] = [];
  ngOnInit(): void {
    this.attendance = [{}];
  }
}
