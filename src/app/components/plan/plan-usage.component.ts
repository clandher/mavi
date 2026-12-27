import { Component, OnInit } from '@angular/core';
import { PlanService } from '@app/core/plan.service';

/** El plan de la academia y cuántos alumnos activos lleva. */
@Component({
    selector: 'app-plan-usage',
    template: `
        @if (planService.usage(); as usage) {
        @if (usage.plan; as plan) {
        <section class="mavi-panel plan">
            <div>
                <h2>Tu plan: {{ plan.name }}</h2>
                <p>
                    {{ usage.activeStudents }}
                    {{ plan.maxActiveStudents === null ? 'alumnos activos, sin límite' : 'de ' + plan.maxActiveStudents + ' alumnos activos' }}.
                    Solo cuenta quien tiene una inscripción vigente.
                </p>
            </div>
            <a class="btn btn-sm btn-outline" [href]="planService.changePlanLink(plan.name)" target="_blank" rel="noopener">Cambiar de plan</a>
            @if (plan.maxActiveStudents; as max) {
            <progress [value]="usage.activeStudents" [max]="max" aria-label="Alumnos activos del plan"></progress>
            }
        </section>
        }
        }
    `,
    styles: `
        .plan {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px 24px;
            margin-bottom: 24px;
        }

        .plan > div {
            flex: 1 1 260px;
        }

        h2 {
            margin: 0 0 4px;
            font-size: 17px;
            font-weight: 500;
        }

        p {
            margin: 0;
            color: var(--texto-2);
        }

        progress {
            flex: 1 0 100%;
            height: 6px;
            appearance: none;
            border: 0;
            border-radius: 3px;
            overflow: hidden;
            background: var(--elevado);
        }

        progress::-webkit-progress-bar {
            background: var(--elevado);
        }

        progress::-webkit-progress-value {
            background: var(--tinta);
        }

        progress::-moz-progress-bar {
            background: var(--tinta);
        }
    `,
})
export class PlanUsageComponent implements OnInit {
    constructor(public planService: PlanService) { }

    ngOnInit(): void {
        this.planService.fetch();
    }
}
