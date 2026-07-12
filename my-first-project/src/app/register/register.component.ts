import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  firstName = '';
  lastName = '';
  employeeCode = '';
  email = '';
  password = '';
  confirmPassword = '';
  message = '';
  messageClass = 'alert-danger';

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    if (!this.firstName || !this.lastName || !this.employeeCode || !this.email || !this.password || !this.confirmPassword) {
      this.message = 'Veuillez remplir tous les champs.';
      this.messageClass = 'alert-danger';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Les mots de passe ne correspondent pas.';
      this.messageClass = 'alert-danger';
      return;
    }

    this.authService.register(`${this.firstName} ${this.lastName}`, this.email, this.password).subscribe({
      next: () => {
        this.message = 'Inscription réussie ! Vous êtes connecté.';
        this.messageClass = 'alert-success';
        setTimeout(() => this.router.navigate(['/dashboard']), 1000);
      },
      error: (error) => {
        this.message = error?.error?.message || 'Erreur lors de l’inscription.';
        this.messageClass = 'alert-danger';
      }
    });
  }
}
