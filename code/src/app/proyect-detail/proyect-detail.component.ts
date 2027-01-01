import { Component, ElementRef, HostListener, Input, OnChanges, OnDestroy, Output, EventEmitter, SimpleChanges, ViewChild } from '@angular/core';
import language_es from "../../assets/languages/es-ES.json";
import language_en from "../../assets/languages/en-US.json";

@Component({
  selector: 'app-proyect-detail',
  templateUrl: './proyect-detail.component.html',
  styleUrls: ['./proyect-detail.component.scss']
})
export class ProyectDetailComponent implements OnChanges, OnDestroy {

  @Input() language?: string;
  @Input() projectId: string | null = null;
  @Output() close = new EventEmitter<void>();
  private dialogCloseButton?: ElementRef<HTMLButtonElement>;

  @ViewChild('closeButton')
  set closeButton(element: ElementRef<HTMLButtonElement> | undefined) {
    this.dialogCloseButton = element;
    if (element && this.projectId) {
      element.nativeElement.focus();
    }
  }

  text = language_es.proyect_section;
  private restoreFocusTo: HTMLElement | null = null;

  get selectedProject() {
    return this.text.proyects.find(project => project.identifier === this.projectId);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['language']) {
      this.text = this.language === 'en-US' ? language_en.proyect_section : language_es.proyect_section;
    }

    if (changes['projectId']) {
      if (this.projectId && !changes['projectId'].previousValue) {
        this.restoreFocusTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      document.body.classList.toggle('avoidScroll', Boolean(this.projectId));
      if (!this.projectId) {
        this.restoreFocusTo?.focus();
        this.restoreFocusTo = null;
      }
    }
  }

  ngOnDestroy(): void {
    document.body.classList.remove('avoidScroll');
  }

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    if (this.projectId) {
      this.closePopUp();
    }
  }

  @HostListener('document:keydown.tab', ['$event'])
  keepFocusInDialog(event: KeyboardEvent): void {
    if (this.projectId) {
      const dialog = document.querySelector<HTMLElement>('.proyect-detail-content');
      const focusableElements = dialog?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements?.length) {
        event.preventDefault();
        this.dialogCloseButton?.nativeElement.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  }

  closePopUp(): void {
    this.close.emit();
  }
}
