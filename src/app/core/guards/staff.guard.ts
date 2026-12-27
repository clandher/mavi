import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth.service';

/** Pantallas del personal: a alumnos y tutores los regresa al inicio. */
export const staffGuard: CanActivateFn = () => inject(AuthService).isStaff || inject(Router).createUrlTree(['/app']);
