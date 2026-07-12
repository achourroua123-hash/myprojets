import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface UserSession {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly userKey = 'office-hr-user';
  private readonly tokenKey = 'office-hr-token';
  private currentUser: UserSession | null = null;
  private token: string | null = null;

  constructor(private http: HttpClient, private router: Router) {
    this.loadSession();
  }

  private loadSession(): void {
    const savedUser = localStorage.getItem(this.userKey);
    const savedToken = localStorage.getItem(this.tokenKey);

    if (savedUser && savedToken) {
      this.currentUser = JSON.parse(savedUser);
      this.token = savedToken;
    }
  }

  private saveSession(user: UserSession, token: string): void {
    this.currentUser = user;
    this.token = token;
    localStorage.setItem(this.userKey, JSON.stringify(user));
    localStorage.setItem(this.tokenKey, token);
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/login`, { email, password }).pipe(
      tap(response => {
        this.saveSession(response.user, response.token);
      })
    );
  }

  register(name: string, email: string, password: string): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/register`, { name, email, password }).pipe(
      tap(response => {
        this.saveSession(response.user, response.token);
      })
    );
  }

  logout(): void {
    this.currentUser = null;
    this.token = null;
    localStorage.removeItem(this.userKey);
    localStorage.removeItem(this.tokenKey);
    this.router.navigate(['/login']);
  }

  updateLocalUser(user: UserSession): void {
    this.currentUser = user;
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  refreshUser(): Observable<UserSession> {
    return this.http.get<UserSession>(`${environment.apiUrl}/user`).pipe(
      tap(u => this.updateLocalUser(u))
    );
  }

  isAuthenticated(): boolean {
    return !!this.token;
  }

  getToken(): string | null {
    return this.token;
  }

  getUser(): UserSession | null {
    return this.currentUser;
  }
}
