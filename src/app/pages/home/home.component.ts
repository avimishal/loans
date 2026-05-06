import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ButtonComponent } from '../../../components/button/button.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ButtonComponent, RouterLink],
  template: `
    <main
      dir="rtl"
      class="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden bg-gradient-to-b from-[#f8fafc] to-white px-4 py-12"
    >
      <div class="absolute start-4 top-4 z-10 flex shrink-0">
        <img src="assets/images/logo.svg" alt="מגדל" width="70" height="25" class="object-contain" />
      </div>
      <div class="mb-12 text-center">
        <h1 class="text-2xl font-bold tracking-tight text-[var(--color-primary)] md:text-3xl">
          תרחישים
        </h1>
        <p class="mt-2 text-[15px] font-normal text-[var(--color-muted)]">
          בחר תרחיש לבדיקה
        </p>
      </div>
      <div class="flex w-full max-w-[820px] flex-col gap-10 md:flex-row md:gap-16">
        <section class="flex min-w-0 flex-1 flex-col rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm md:min-w-[320px] md:p-8">
          <div class="mb-5">
            <h2 class="text-lg font-bold text-[var(--color-primary)]">פדיון קשת</h2>
            <p class="mt-1 text-[13px] text-[var(--color-muted)]">(עוד לא מוכן – עדיין בתהליך)</p>
          </div>
          <div class="flex flex-col items-stretch gap-2.5">
            <app-button variant="secondary" (clicked)="navigate('/keshet-redemption')">משיכה רגילה</app-button>
            <app-button variant="secondary" (clicked)="navigate('/keshet-redemption?fundScenario=one-loan')">קיימת הלוואה על קופה אחת</app-button>
            <app-button variant="secondary" (clicked)="navigate('/keshet-redemption?fundScenario=two-loans')">קיימת הלוואה על 2 קופות</app-button>
            <app-button variant="secondary" (clicked)="navigate('/keshet-redemption?scenario=no-balance')">אין יתרה למשיכה</app-button>
            <app-button variant="secondary" (clicked)="navigate('/keshet-redemption?scenario=system-error')">תקלת מערכת</app-button>
          </div>
        </section>
        <section class="flex min-w-0 flex-1 flex-col rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm md:min-w-[320px] md:p-8">
          <h2 class="mb-5 text-lg font-bold text-[var(--color-primary)]">סימולטור הלוואות</h2>
          <div class="flex flex-col items-stretch gap-2.5">
            <app-button variant="secondary" (clicked)="navigate('/loan-simulator?scenario=multi-accounts')">מספר חשבונות</app-button>
            <app-button variant="secondary" (clicked)="navigate('/loan-simulator?scenario=single-account')">חשבון אחד</app-button>
            <app-button variant="secondary" (clicked)="navigate('/loan-simulator?scenario=no-accounts')">אין חשבונות</app-button>
            <app-button variant="secondary" (clicked)="navigate('/loan-simulator?scenario=system-error')">תקלת מערכת</app-button>
          </div>
        </section>
      </div>
    </main>
  `,
})
export class HomeComponent {
  constructor(private router: Router) {}

  navigate(url: string): void {
    const [path, query] = url.split('?');
    const queryParams: Record<string, string> = {};
    if (query) {
      new URLSearchParams(query).forEach((v, k) => (queryParams[k] = v));
    }
    this.router.navigate([path], { queryParams });
  }
}
