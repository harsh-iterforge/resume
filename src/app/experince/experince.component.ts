import { Component ,Input} from '@angular/core';

@Component({
  selector: 'app-experince',
  templateUrl: './experince.component.html',
  styleUrl: './experince.component.scss'
})
export class ExperinceComponent {
  @Input() roles : any;

}
