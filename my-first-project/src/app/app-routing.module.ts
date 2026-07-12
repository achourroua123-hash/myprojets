// Importe les modules nécessaires d'Angular
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Importe les composants
import { EmployeecrudComponent } from './employeecrud/employeecrud.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { RegisterComponent } from './register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LayoutComponent } from './shared/layout/layout.component';
import { ProfileComponent } from './profile/profile.component';
import { AuthGuard } from './auth.guard';

// Définit les routes de l'application
const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
      { path: 'employees', component: EmployeecrudComponent, canActivate: [AuthGuard] },
      { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];

// Déclare le module Angular pour la gestion des routes (AppRoutingModule)
@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
