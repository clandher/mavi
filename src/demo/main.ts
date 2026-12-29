/**
 * Demo pública de Mavi: la app de verdad con una academia inventada, sin sesión y sin servidor.
 * Se compila aparte (`npm run build:demo`) para ponerla junto a la landing; la app de las
 * academias no incluye nada de esta carpeta.
 */
import { HttpBackend } from '@angular/common/http';
import { ApplicationConfig, Injectable, mergeApplicationConfig } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';
import { appConfig } from '../app/app.config';
import { routes } from '../app/app.routes';
import { AuthService } from '../app/core/auth.service';
import { academy, DemoBackend } from './backend';
import { DemoApp } from './demo-app';

// Nada se guarda en el equipo: lo que la app recuerda vive solo mientras la pestaña esté abierta.
const memory = new Map<string, string>();
Object.defineProperty(window, 'localStorage', {
    value: {
        getItem: (key: string) => memory.get(key) ?? null,
        setItem: (key: string, value: string) => void memory.set(key, String(value)),
        removeItem: (key: string) => void memory.delete(key),
    },
});
memory.set('auth_token', 'fake-jwt-token-demo');
memory.set('user_data', JSON.stringify(academy.user));

@Injectable()
class DemoAuth extends AuthService {
    /** «Cerrar sesión» regresa a la página de Mavi. */
    override logout(): void {
        location.assign('../index.html');
    }
}

const demoConfig: ApplicationConfig = {
    providers: [
        // Con `#` en la dirección, la demo funciona en cualquier carpeta de un sitio estático.
        provideRouter(routes, withHashLocation()),
        { provide: HttpBackend, useClass: DemoBackend },
        { provide: AuthService, useClass: DemoAuth },
    ],
};

bootstrapApplication(DemoApp, mergeApplicationConfig(appConfig, demoConfig)).catch(err => console.error(err));
