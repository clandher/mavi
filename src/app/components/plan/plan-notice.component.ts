import { Component } from '@angular/core';
import { PlanService } from '@app/core/plan.service';

/** Aviso para el personal cuando los alumnos activos se acercan al límite del plan. */
@Component({
    selector: 'app-plan-notice',
    template: `
        @if (planService.usage(); as usage) {
        @if (usage.plan && usage.level !== 'OK') {
        <div class="aviso" [class.lleno]="usage.level === 'FULL'" role="status">
            <p>
                <strong>{{ usage.activeStudents }} alumnos activos; tu plan llega hasta {{ usage.plan.maxActiveStudents }}.</strong>
                {{ usage.level === 'FULL'
                    ? 'Puedes seguir trabajando con los que ya tienes. Para dar de alta a otro, cambia de plan.'
                    : 'Al completarlos ya no podrás dar de alta alumnos nuevos.' }}
            </p>
            <a class="btn btn-sm btn-outline" [href]="planService.changePlanLink(usage.plan.name)" target="_blank" rel="noopener">Cambiar de plan</a>
        </div>
        }
        }
    `,
    styles: `
        .aviso {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px 24px;
            margin-bottom: 24px;
            padding: 14px 16px;
            background: var(--superficie);
            border: 1px solid var(--linea-control);
            border-radius: var(--radio-panel);
        }

        .lleno {
            border-color: var(--tinta);
        }

        p {
            flex: 1 1 260px;
            margin: 0;
            color: var(--texto-2);
        }

        strong {
            color: var(--tinta);
            font-weight: 500;
        }
    `,
})
export class PlanNoticeComponent {
    constructor(public planService: PlanService) { }
}
