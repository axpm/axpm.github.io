import { Component, HostListener, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import language_es from "../../assets/languages/es-ES.json";
import language_en from "../../assets/languages/en-US.json";

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit, OnChanges {

  @Input() language?: string;

  text = language_es.menu;
  isOpen = false;
  openLabel = 'Open navigation';
  closeLabel = 'Close navigation';

  constructor() { }

  ngOnInit(): void {
    this.selectLanguage();
  }

  ngOnChanges(changes: SimpleChanges) {
    this.selectLanguage();
  }

  selectLanguage() {
    if (this.language == "es-ES") {
      this.text = language_es.menu;
      this.openLabel = 'Abrir navegación';
      this.closeLabel = 'Cerrar navegación';
    } else if (this.language == "en-US") {
      this.text = language_en.menu;
      this.openLabel = 'Open navigation';
      this.closeLabel = 'Close navigation';
    }
  }

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }

  closeMenu() {
    this.isOpen = false;
  }

  @HostListener('document:keydown.escape')
  closeOnEscape() {
    this.closeMenu();
  }
}
