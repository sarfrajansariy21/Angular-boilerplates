import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Production-ready state management using Signals
  private _isAuthenticated = signal<boolean>(this.checkSession());

  get isAuthenticated() {
    return this._isAuthenticated.asReadonly();
  }

  login() {
    // Simulate login persistence
    localStorage.setItem('isLoggedIn', 'true');
    this._isAuthenticated.set(true);
  }

  logout() {
    localStorage.removeItem('isLoggedIn');
    this._isAuthenticated.set(false);
  }

  private checkSession(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}
