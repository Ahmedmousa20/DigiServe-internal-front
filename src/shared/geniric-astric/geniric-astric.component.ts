import { TranslateModule } from '@ngx-translate/core';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-geniric-astric',
  imports: [TranslateModule],
  templateUrl: './geniric-astric.component.html',
  styleUrl: './geniric-astric.component.scss'
})
export class GeniricAstricComponent {
 @Input() labelKey!: string;

  @Input() required = false;

  @Input() for?: string;
  @Input() extraClass: string = ''; // default empty

}
