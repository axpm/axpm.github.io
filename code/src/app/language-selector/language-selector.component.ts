import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-language-selector',
  templateUrl: './language-selector.component.html',
  styleUrls: ['./language-selector.component.scss']
})
export class LanguageSelectorComponent {

  @Input() current_language?: string;
  @Output() change_language = new EventEmitter<string>();

  changeLanguage(language: string) {
    this.change_language.emit(language);
  }
}
