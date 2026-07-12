// Importe les modules nécessaires pour les tests unitaires Angular
import { ComponentFixture, TestBed } from '@angular/core/testing';

// Importe le composant à tester
import { EmployeecrudComponent } from './employeecrud.component';

// Définit une suite de tests pour le composant EmployeecrudComponent
describe('EmployeecrudComponent', () => {
  // Déclare les variables qui seront utilisées dans les tests
  let component: EmployeecrudComponent;
  let fixture: ComponentFixture<EmployeecrudComponent>;

  // Avant chaque test, configure le module de test
  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EmployeecrudComponent] // Déclare les composants utilisés dans le test
    });

    // Crée une instance du composant et de son fixture
    fixture = TestBed.createComponent(EmployeecrudComponent);
    component = fixture.componentInstance;

    // Détecte les changements dans le composant
    fixture.detectChanges();
  });

  // Teste si le composant a été créé avec succès
  it('should create', () => {
    // Vérifie que le composant existe (n'est pas null ou undefined)
    expect(component).toBeTruthy();
  });
});
