import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  stats = [
    { title: 'Employés', value: '150', icon: 'bi-people-fill', color: 'primary' },
    { title: 'Utilisateurs', value: '24', icon: 'bi-person-check-fill', color: 'success' },
    { title: 'Nouveaux', value: '12', icon: 'bi-plus-circle-fill', color: 'warning' }
  ];
}
