import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { AdminStat, Activity, NavigationItem } from '../models/all.interface';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-panel.component.html',
  styleUrl: './admin-panel.component.scss'
})
export class AdminPanelComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  stats: AdminStat[] = [
    { label: 'Total Sales', value: '$24,500', change: '+12.5%', icon: 'sales' },
    { label: 'Total Users', value: '1,240', change: '+5.2%', icon: 'users' },
    { label: 'Total Products', value: '85', change: '+2.1%', icon: 'products' },
    { label: 'Active Sessions', value: '42', change: '-1.5%', icon: 'sessions' }
  ];

  recentActivity: Activity[] = [
    { user: 'John Doe', action: 'Purchased Phone XL', time: '2 mins ago', status: 'completed' },
    { user: 'Jane Smith', action: 'Signed up', time: '15 mins ago', status: 'pending' },
    { user: 'Bob Johnson', action: 'Updated profile', time: '1 hour ago', status: 'completed' },
    { user: 'Alice Brown', action: 'Purchased Phone Mini', time: '3 hours ago', status: 'completed' }
  ];

  navItems: NavigationItem[] = [
    { label: 'Dashboard', icon: 'dashboard', active: true },
    { label: 'Products', icon: 'products', active: false, route: '/products' },
    { label: 'Users', icon: 'users', active: false },
    { label: 'Settings', icon: 'settings', active: false }
  ];

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  navigateTo(route?: string) {
    if (route) this.router.navigate([route]);
  }
}
