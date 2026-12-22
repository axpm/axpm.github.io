import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-proyect',
  templateUrl: './proyect.component.html',
  styleUrls: ['./proyect.component.scss']
})
export class ProyectComponent {

  @Input() title?: String;
  @Input() content?: String;
  @Input() img?: String;
  @Input() img_alt?: String;
  @Input() btn?: String;
  @Input() id?: string;
  @Input() index = 1;
  @Input() language?: string;
  @Output() openProject = new EventEmitter<string>();

}
