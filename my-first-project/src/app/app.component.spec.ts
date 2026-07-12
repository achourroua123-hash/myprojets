// Importe le module de test Angular
import { TestBed } from '@angular/core/testing';

// Importe le module de test pour les routes Angular
import { RouterTestingModule } from '@angular/router/testing';

// Importe le composant à tester
import { AppComponent } from './app.component';

// Définit une suite de tests pour le composant AppComponent
describe('AppComponent', () => {

  // Avant chaque test, configure le module de test
  beforeEach(() => TestBed.configureTestingModule({
    imports: [RouterTestingModule],  // Importe le module de test pour les routes
    declarations: [AppComponent]     // Déclare les composants utilisés dans le test
  }));

  // Teste si le composant a été créé avec succès
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // Teste si le titre du composant est correct
  it(`should have as title 'my-first-project'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('my-first-project');
  });

  // Teste si le titre du composant est rendu correctement dans le DOM
  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();  // Déclenche la détection des changements
    const compiled = fixture.nativeElement as HTMLElement;
    // Vérifie que l'élément HTML contient le titre attendu
    expect(compiled.querySelector('.content span')?.textContent).toContain('my-first-project app is running!');
  });
});
