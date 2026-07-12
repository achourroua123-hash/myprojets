import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../auth.service';
import { APP_CONFIG } from '../../app-config';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  showHeader = true;
  showFooter = true;

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.updateLayout(this.router.url);
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.updateLayout(event.urlAfterRedirects);
    });
  }

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  get userName(): string {
    const u = this.authService.getUser();
    return u ? u.name : '';
  }

  get projectName(): string {
    return APP_CONFIG.projectName;
  }

  logout(): void {
    this.authService.logout();
  }

  private updateLayout(url: string): void {
    const hideLayout = url === '/' || url === '' || url === '/login' || url === '/register';
    this.showHeader = !hideLayout;
    this.showFooter = !hideLayout;
  }
}
