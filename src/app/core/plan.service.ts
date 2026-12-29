import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { buildUrl } from './base-http';

export interface PlanUsage {
    /** `null` = la academia no tiene plan asignado y no se limita. */
    plan: { id: string; name: string; maxActiveStudents: number | null } | null;
    activeStudents: number;
    level: 'OK' | 'NEAR' | 'FULL';
}

/** WhatsApp a donde llegan los cambios de plan (52 = México). */
const WHATSAPP = '528131011122';

@Injectable({ providedIn: 'root' })
export class PlanService {
    private readonly _usage = signal<PlanUsage | null>(null);
    readonly usage = this._usage.asReadonly();

    constructor(private http: HttpClient) { }

    /** Solo para el personal: a alumnos y tutores la API les responde 403. */
    fetch(): void {
        this.http.get<PlanUsage>(buildUrl('plan')).subscribe({
            next: usage => this._usage.set(usage),
            error: () => this._usage.set(null),
        });
    }

    changePlanLink(planName: string): string {
        const message = `Hola, uso Mavi con el plan «${planName}» y quiero cambiar de plan.`;
        return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    }
}
