// Importe le module Component d'Angular
import { Component } from '@angular/core';

// Définit le composant principal de l'application
@Component({
  // Sélecteur utilisé pour identifier le composant dans le HTML
  selector: 'app-root',

  // Chemin vers le fichier HTML associé au composant
  templateUrl: './app.component.html',

  // Liste des fichiers de style associés au composant
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  // Propriété qui stocke le titre de l'application
  title = 'my-first-project';
}

