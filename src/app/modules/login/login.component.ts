import { Component, inject } from '@angular/core';
import {
    ReactiveFormsModule,
    FormBuilder,
    FormGroup,
    FormsModule
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { environment } from 'src/environments/environment';
import { AuthService } from '../../core/auth.service';
import { FormGroupComponent } from "@app/components/form-group/form-group.component";
import { MaviValidators } from '@app/core/mavi-validators';
import { BtnLoadingComponent } from '@app/components/btn-loading/btn-loading.component';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule, FormsModule, FormGroupComponent, BtnLoadingComponent],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent {
    private fb = inject(FormBuilder);
    private authService = inject(AuthService);
    private route = inject(ActivatedRoute);

    readonly academies = environment.academies;

    loginForm: FormGroup;
    errorMessage: string | null = null;
    showPassword = false;

    constructor() {
        // La liga que se comparte con el personal ya trae la clave: /login?academia=norte
        const academy = this.route.snapshot.queryParamMap.get('academia') ?? this.authService.academy;
        this.loginForm = this.fb.group({
            academy: [academy, this.academies ? [MaviValidators.required()] : []],
            email: ['', [MaviValidators.required()]],
            password: ['', [MaviValidators.required(), MaviValidators.minLength(6)]]
        });
    }

    async onSubmit(): Promise<void> {
        if (this.loginForm.invalid) {
            this.markFormAsTouched();
            return;
        }

        this.errorMessage = null;
        const { academy, email, password } = this.loginForm.value;
        try {
            await this.authService.login({ academy: academy.trim().toLowerCase(), email, password }).toPromise();
        } catch (err: any) {
            this.errorMessage = err.error?.message || 'Error al iniciar sesión. Por favor, verifica tus credenciales.';
        }
    }

    private markFormAsTouched(): void {
        Object.values(this.loginForm.controls).forEach(control => {
            control.markAsTouched();
        });
    }
}