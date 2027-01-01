import { AfterViewInit, Component, ElementRef, Input, OnDestroy, Output, EventEmitter, ViewChild } from '@angular/core';

@Component({
  selector: 'app-proyect',
  templateUrl: './proyect.component.html',
  styleUrls: ['./proyect.component.scss']
})
export class ProyectComponent implements AfterViewInit, OnDestroy {

  @Input() title?: string;
  @Input() content?: string;
  @Input() img?: string;
  @Input() img_alt?: string;
  @Input() btn?: string;
  @Input() id?: string;
  @Input() index = 1;
  @Input() language?: string;

  @Output() openProject = new EventEmitter<string>();
  @ViewChild('projectCard', { static: true }) private projectCard?: ElementRef<HTMLElement>;

  isVisible = typeof IntersectionObserver === 'undefined'
    || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

  private visibilityObserver?: IntersectionObserver;

  ngAfterViewInit(): void {
    if (this.isVisible) {
      return;
    }

    this.visibilityObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        this.isVisible = true;
        this.visibilityObserver?.disconnect();
      }
    }, { threshold: 0.15 });

    if (this.projectCard) {
      this.visibilityObserver.observe(this.projectCard.nativeElement);
    }
  }

  ngOnDestroy(): void {
    this.visibilityObserver?.disconnect();
  }
}
