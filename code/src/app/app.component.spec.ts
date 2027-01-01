import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the portfolio title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Alejandro Prieto Macías | AI & Data Engineer');
  });

  it('should update the selected language', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.frontpage__profile h2').textContent).toContain('Ingeniero de IA y Datos');
    app.selectLanguage('en-US');
    fixture.detectChanges();
    expect(app.language).toBe('en-US');
    expect(fixture.nativeElement.querySelector('.frontpage__profile h2').textContent).toContain('AI & Data Engineer');
  });

  it('should open a project and keep its identity when switching languages', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.section__open').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeTruthy();
    fixture.componentInstance.selectLanguage('en-US');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('#project-dialog-title').textContent).toContain('Sports Retail');
    fixture.nativeElement.querySelector('.proyect-detail-content__close').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull();
  });
});
