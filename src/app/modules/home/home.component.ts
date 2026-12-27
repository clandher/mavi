// dashboard.component.ts
import { Component } from '@angular/core';
import { AuthService } from '../../core/auth.service';
import { SchoolService } from '../../core/school.service';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, startWith } from 'rxjs/operators';
import { PlanService } from '@app/core/plan.service';
import { PlanNoticeComponent } from '@app/components/plan/plan-notice.component';
import { School } from '@app/core/dto';
import { DomSanitizer } from '@angular/platform-browser';
import { BaseHttp } from '../../core/base-http'; // Add this import
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { initials } from '@app/core/helpers';

@Component({
    standalone: true,
    imports: [CommonModule, RouterModule, PlanNoticeComponent],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    // Ver «solo-personal» y «solo-lectura» en styles.scss.
    host: { '[class.solo-consulta]': '!authService.isStaff' },
})
export class HomeComponent {
    menuOpen = false;

    public school: School | null = null;
    public logoUrl: string | null = null;

    constructor(
        public authService: AuthService,
        public schoolService: SchoolService,
        private sanitizer: DomSanitizer,
        private http: HttpClient,
        private toastr: ToastrService,
        router: Router,
        planService: PlanService,
    ) {
        // Se vuelve a contar al cambiar de pantalla, por si hubo altas o bajas.
        router.events.pipe(
            filter(event => event instanceof NavigationEnd),
            startWith(null),
            takeUntilDestroyed(),
        ).subscribe(() => {
            if (this.authService.isStaff) planService.fetch();
        });

        this.schoolService.changes.subscribe(school => {
            this.school = school;
            this.logoUrl = school?.logoUrl || null;
        });
    }

    toggleMenu(): void {
        this.menuOpen = !this.menuOpen;
    }

    logout(): void {
        this.authService.logout();
        this.menuOpen = false;
    }

    getInitials(name: string): string {
        return initials(name);
    }

    onLogoSelected(event: Event): void {
        const file = (event.target as HTMLInputElement).files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            this.logoUrl = this.sanitizer.bypassSecurityTrustUrl(reader.result as string) as string;
        };
        reader.readAsDataURL(file);


        const formData = new FormData();
        formData.append('file', file);

        const schoolsAPI = new BaseHttp(`schools/${this.schoolService.value.id}/logo`, this.http);
        schoolsAPI.post<FormData, any>(formData).subscribe({
            next: () => {
                this.schoolService.fetch();
                this.toastr.success('Logo subido correctamente');
            },
            error: (err) => {
                this.toastr.error('Error al subir el logo');
            }
        });
    }
}