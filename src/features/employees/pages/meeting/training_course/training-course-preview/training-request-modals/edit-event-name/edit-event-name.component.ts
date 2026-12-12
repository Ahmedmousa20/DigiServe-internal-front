import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { DatePicker } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
import { InputText } from 'primeng/inputtext';
@Component({
  selector: 'app-edit-event-name',
  imports: [FormsModule, DatePicker, TableModule, InputText],
  templateUrl: './edit-event-name.component.html',
  styleUrl: './edit-event-name.component.scss'
})
export class EditEventNameComponent {
  showDetails: boolean = false;
  attendance: any[] = [];
  ngOnInit(): void {
    this.attendance = [{}];
  }
}
