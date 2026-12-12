import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {  Input } from '@angular/core';

@Component({
  selector: 'app-geniric-status-icon',
  imports: [CommonModule],
  templateUrl: './geniric-status-icon.component.html',
  styleUrl: './geniric-status-icon.component.scss'
})
export class GeniricStatusIconComponent {
  @Input() value: boolean = false;

}
