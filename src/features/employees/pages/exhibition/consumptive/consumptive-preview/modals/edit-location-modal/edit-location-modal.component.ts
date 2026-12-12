import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { InputText } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';

@Component({
  selector: 'app-edit-location-modal',
  imports: [FormsModule, TextareaModule, InputText],
  templateUrl: './edit-location-modal.component.html',
  styleUrl: './edit-location-modal.component.scss',
})
export class EditLocationModalComponent {
  showDetails: boolean = false;
  attendance: any[] = [];
  ngOnInit(): void {
    this.attendance = [{}];
  }
}
