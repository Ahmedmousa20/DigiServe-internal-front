import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-modification-requests',
  imports: [TableModule],
  templateUrl: './modification-requests.component.html',
  styleUrl: './modification-requests.component.scss'
})
export class ModificationRequestsComponent {
  attendance: any[] = [];

  ngOnInit() {
    this.attendance = [{}];
  }
}
