import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { BaseHttp, buildUrl } from './base-http';
import { User } from './dto';

export interface NewAcademy {
    academy: string;
    name: string;
    contact: string;
    email: string;
    phone: string;
    password: string;
}


@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private _currentUser = signal<User | null>(null);
    /** Ya hubo una sesión en esta página: quedan en memoria su escuela, su plan y su logo. */
    private _hadSession = false;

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
        this._hadSession = true;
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

    /** Clave de la última academia con la que se entró en este equipo. */
    get academy(): string {
        return localStorage.getItem('academy') ?? '';
    }

    login({ academy, ...credentials }: { academy: string; email: string; password: string }): Observable<any> {
        // Si no hay varias academias, la clave va vacía y el servidor no la mira.
        const headers = { 'X-Academy': academy };
        return this.http.post(buildUrl('auth/login'), credentials, { headers }).pipe(
            tap((response: any) => {
                if (academy !== this.academy) this._changeAcademy(academy);
                localStorage.setItem('auth_token', response.token);
                this.setUserData(response.user);
                if (this._hadSession) window.location.assign('/app');
                else this.router.navigate(['/app']);
            })
        );
    }

    register(academy: NewAcademy): Observable<any> {
        return new BaseHttp('auth/register', this.http).post(academy);
    }

    /** Los filtros guardados llevan ids que en otra academia son de otra cosa. */
    private _changeAcademy(academy: string): void {
        Object.keys(localStorage).filter(key => key.startsWith('filter.')).forEach(key => localStorage.removeItem(key));
        localStorage.setItem('academy', academy);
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