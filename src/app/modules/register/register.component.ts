import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { FormGroupComponent } from '@app/components/form-group/form-group.component';
import { MaviValidators } from '@app/core/mavi-validators';
import { BtnLoadingComponent } from '@app/components/btn-loading/btn-loading.component';

/** «Academia Ñandú 2» → «academia-nandu-2» */
export function academyKey(name: string): string {
    return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
        .replace(/[^a-z0-9]+/g, '-').slice(0, 40).replace(/^-+|-+$/g, '');
}

const matches = (pattern: RegExp, message: string) => (control: AbstractControl) =>
    !control.value || pattern.test(control.value) ? null : { message };

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [ReactiveFormsModule, RouterModule, FormGroupComponent, BtnLoadingComponent],
    templateUrl: './register.component.html',
    // Es la misma pantalla que la de entrar, con otro formulario.
    styleUrls: ['../login/login.component.scss']
})
export class RegisterComponent {
    private authService = inject(AuthService);
    private router = inject(Router);

    // La API revisa lo mismo (mavi-backend, cloudflare/directory.ts).
    form = inject(FormBuilder).nonNullable.group({
        name: ['', [MaviValidators.required(), MaviValidators.minLength(3)]],
        academy: ['', [MaviValidators.required(), MaviValidators.minLength(3),
            matches(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Solo minúsculas sin acento, números y guiones.')]],
        contact: ['', [MaviValidators.required()]],
        email: ['', [MaviValidators.required(), MaviValidators.email()]],
        phone: [''],
        password: ['', [MaviValidators.required(), MaviValidators.minLength(8), matches(/^\S+$/, 'No lleva espacios.')]],
    });
    errorMessage: string | null = null;
    showPassword = false;
    keyEdited = false;

    suggestKey(): void {
        if (!this.keyEdited) this.form.patchValue({ academy: academyKey(this.form.getRawValue().name) });
    }

    async onSubmit(): Promise<void> {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.errorMessage = null;
        const data = this.form.getRawValue();
        const { academy, email, password } = data;
        try {
            await firstValueFrom(this.authService.register(data));
        } catch (err: any) {
            this.errorMessage = err.error?.message || 'No se pudo registrar la academia. Intenta de nuevo.';
            return;
        }
        try {
            await firstValueFrom(this.authService.login({ academy, email, password }));
        } catch {
            // La academia ya quedó creada: solo falta entrar.
            this.router.navigate(['/login'], { queryParams: { academia: academy } });
        }
    }
}
