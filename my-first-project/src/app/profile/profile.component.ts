import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService, UserSession } from '../auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  user: Partial<UserSession & { password?: string }> = {};
  message = '';

  constructor(private http: HttpClient, private authService: AuthService) {}

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {
    this.http.get<UserSession>(`${environment.apiUrl}/user`).subscribe(u => {
      this.user = { ...u };
    });
  }

  save(): void {
    const payload: any = { name: this.user.name, email: this.user.email };
    if (this.user.password) { payload.password = this.user.password; }

    this.http.put<UserSession>(`${environment.apiUrl}/user`, payload).subscribe({
      next: (u) => {
        this.authService.updateLocalUser(u);
        this.message = 'Profil mis à jour.';
      },
      error: (err) => {
        this.message = err?.error?.message || 'Erreur lors de la sauvegarde.';
      }
    });
  }
}
