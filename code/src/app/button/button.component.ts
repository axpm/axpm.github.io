import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {

  @Input() text?: string;

  @Input() type = "default";
  @Input() link?: string;
  @Input() img?: string;
  @Input() color?: string;

  @Input() move = false;

  get isExternalLink(): boolean {
    return Boolean(this.link && /^https?:\/\//i.test(this.link));
  }
}
