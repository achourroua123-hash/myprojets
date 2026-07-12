// Importe le module principal Angular
import { NgModule } from '@angular/core';

// Importe le module BrowserModule qui fournit des services spécifiques au navigateur
import { BrowserModule } from '@angular/platform-browser';

// Importe le module de routage de l'application
import { AppRoutingModule } from './app-routing.module';

// Importe le composant racine de l'application
import { AppComponent } from './app.component';

// Importe le composant EmployeecrudComponent
import { EmployeecrudComponent } from './employeecrud/employeecrud.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { RegisterComponent } from './register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LayoutComponent } from './shared/layout/layout.component';
import { ProfileComponent } from './profile/profile.component';

// Importe le module FormsModule pour gérer les formulaires dans l'application
import { FormsModule } from '@angular/forms';

// Importe le module HttpClientModule pour effectuer des requêtes HTTP
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './auth.interceptor';

// Déclare le module principal de l'application
@NgModule({
  // Déclare les composants de l'application
  declarations: [
    AppComponent,
    EmployeecrudComponent,
    LoginComponent,
    HomeComponent,
    RegisterComponent,
    DashboardComponent,
    LayoutComponent,
    ProfileComponent
  ],

  // Importe les modules nécessaires à l'application
  imports: [
    BrowserModule,          // Module pour le navigateur
    AppRoutingModule,      // Module de routage
    FormsModule,            // Module pour les formulaires
    HttpClientModule        // Module pour les requêtes HTTP
  ],

  // Fournit des services à l'application
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],

  // Définit le composant racine à démarrer lors du lancement de l'application
  bootstrap: [AppComponent]
})
export class AppModule { }
