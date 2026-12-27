import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { BaseHttp } from './base-http';
import { User } from './dto';


@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private _currentUser = signal<User | null>(null);

    constructor(private http: HttpClient, private router: Router) {
        this._loadUserFromStorage();
    }

    private _loadUserFromStorage(): void {
        const userData = localStorage.getItem('user_data');
        if (userData) {
            try {
                this._currentUser.set(JSON.parse(userData));
            } catch (e) {
                console.error('Error parsing user data', e);
                this._clearAuthData();
            }
        }
    }

    public setUserData(user: User): void {
        localStorage.setItem('user_data', JSON.stringify(user));
        this._loadUserFromStorage();

    }

    private _clearAuthData(): void {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
        this._currentUser.set(null);
    }

    get user(): User | null {
        return this._currentUser();
    }

    /** Administra usuarios y configuración. */
    get isAdmin(): boolean {
        return !!this.user?.developer;
    }

    /** Alumnos y tutores solo consultan lo suyo. El permiso de verdad lo revisa la API. */
    get isStaff(): boolean {
        // Las sesiones abiertas antes de este cambio no guardaron los roles.
        const roles = this.user?.roles;
        return this.isAdmin || !roles || roles.includes('EMPLOYEE');
    }

    login(credentials: { email: string; password: string }): Observable<any> {
        const authLogin = new BaseHttp('auth/login', this.http);
        return authLogin.post(credentials).pipe(
            tap((response: any) => {
                localStorage.setItem('auth_token', response.token);
                this.setUserData(response.user);
                this.router.navigate(['/app']);
            })
        );
    }

    logout(): void {
        this._clearAuthData();
        this.router.navigate(['/login']);
    }

    isAuthenticated(): boolean {
        return !!this._currentUser() || !!localStorage.getItem('auth_token');
    }

    getToken(): string | null {
        // Implementación segura que retorna string o null
        return localStorage.getItem('auth_token');
    }
}