import { AfterViewInit, Component, ElementRef, inject, ViewChild, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AppComponent } from '../app/app.component';
import { writeAttempts } from './backend';

/** La app de siempre, con la franja que dice que es una demo. */
@Component({
    selector: 'demo-root',
    imports: [AppComponent],
    encapsulation: ViewEncapsulation.None,
    template: `
        <aside class="franja-demo" aria-label="Demostración">
            <p><strong>Demo</strong> · Datos de ejemplo, solo para ver</p>
            <a class="btn btn-primary" [href]="link" target="_blank" rel="noopener">Lo quiero</a>
        </aside>
        <app-root />
        <dialog #sheet class="aviso-demo" aria-labelledby="aviso-demo-titulo">
            <h2 id="aviso-demo-titulo">Es una demo: aquí no se guardan cambios.</h2>
            <p>En tu Mavi sí. Escríbeme por WhatsApp y lo vemos con los datos de tu academia.</p>
            <div>
                <button type="button" class="btn btn-secondary" (click)="sheet.close()">Seguir viendo</button>
                <a class="btn btn-primary" [href]="link" target="_blank" rel="noopener">Lo quiero para mi academia</a>
            </div>
        </dialog>
    `,
    styles: `
        :root { --franja: 48px; }
        .franja-demo {
            position: sticky; top: 0; z-index: 30; height: var(--franja); padding: 0 12px 0 16px;
            display: flex; align-items: center; justify-content: space-between; gap: 12px;
            background: var(--elevado); border-bottom: 1px solid var(--linea); font-size: 14px; line-height: 1.25;
        }
        .franja-demo p { margin: 0; min-width: 0; }
        .franja-demo .btn { flex: none; height: 36px; padding: 0 16px; }
        body app-root .nav-app.nav-app { top: var(--franja); }
        .aviso-demo {
            width: min(440px, calc(100vw - 32px)); padding: 24px; color: var(--tinta);
            background: var(--superficie); border: 1px solid var(--linea); border-radius: var(--radio-panel);
        }
        .aviso-demo::backdrop { background: rgba(0, 0, 0, .6); }
        .aviso-demo h2 { margin: 0 0 8px; font-size: 20px; line-height: 1.3; }
        .aviso-demo p { margin: 0 0 20px; color: var(--texto-2); }
        .aviso-demo div { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
        .aviso-demo .btn { flex: 1 1 auto; justify-content: center; }
    `,
})
export class DemoApp implements AfterViewInit {
    @ViewChild('sheet') private sheet!: ElementRef<HTMLDialogElement>;

    readonly link = `https://wa.me/5218131011122?text=${encodeURIComponent('Hola, vi la demo de Mavi y lo quiero para mi academia.')}`;

    constructor() {
        const router = inject(Router);
        // El rechazo ya abre su ventana; el aviso de error de cada pantalla sobra.
        inject(ToastrService).error = () => null as never;

        // Algunas pantallas enlazan con la dirección completa; aquí la app no vive en la raíz del sitio.
        document.addEventListener('click', event => {
            const href = (event.target as Element).closest?.('a[href^="/app/"]')?.getAttribute('href');
            if (href) {
                event.preventDefault();
                void router.navigateByUrl(href);
            }
        });
    }

    ngAfterViewInit(): void {
        writeAttempts.subscribe(() => {
            if (!this.sheet.nativeElement.open) this.sheet.nativeElement.showModal();
        });
    }
}
