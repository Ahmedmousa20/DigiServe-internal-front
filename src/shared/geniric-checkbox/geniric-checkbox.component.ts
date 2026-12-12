import { R } from '@angular/cdk/overlay.d-BdoMy0hX';
import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe, TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-geniric-checkbox',
  imports: [
    ReactiveFormsModule,
    TranslateModule,
    CommonModule
  ],
  templateUrl: './geniric-checkbox.component.html',
  styleUrl: './geniric-checkbox.component.scss'
})
export class GenericCheckboxComponent implements OnInit {
  @Input() form!: FormGroup;
  @Input() controlName!: string;
  @Input() isCreateMode: boolean =true;
  @Input() hLine: boolean = false;
  ngOnInit(): void {
  }
  get isChecked(): boolean {
    const value = this.form.get(this.controlName)?.value;
    return this.isCreateMode ? true : !!value;

  }
}
