import { Injectable } from '@angular/core';
export type Role = 'admin' | 'user' | 'supervisor';
@Injectable({
  providedIn: 'root'
})
export class AuthService {


  private roleKey = 'role';

  login(role: Role) {
    localStorage.setItem(this.roleKey, role);
  }

  logout() {
    localStorage.removeItem(this.roleKey);
  }

  getRole(): Role | null {
    return localStorage.getItem(this.roleKey) as Role | null;
  }

  isLoggedIn(): boolean {
    return !!this.getRole();
  }
}
