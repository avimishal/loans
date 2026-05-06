import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import {
  ProductDisplayCardComponent,
  type ProductCondition,
  type ProductItem,
} from '../product-display-card/product-display-card.component';
import { SliderFieldComponent } from '../slider-field/slider-field.component';
import { SummaryValueCardComponent } from '../summary-value-card/summary-value-card.component';
import { ButtonComponent } from '../button/button.component';

export type { ProductItem } from '../product-display-card/product-display-card.component';

export interface ProductConditions {
  productId: string;
  loanAmount: number;
  interestType: 'fixed' | 'variable';
  loanType: 'spitzer' | 'balloon' | 'partial_balloon';
  graceMonths: number;
  hasGrace: boolean;
}

const MOCK_PRODUCTS: ProductItem[] = [
  { id: '1', name: 'קרן השתלמות', fundId: '2143245453', fundStatus: 'liquid', maxWithdrawal: 70000 },
  { id: '2', name: 'קופת גמל להשקעה', fundId: '654655764', fundStatus: 'liquid', maxWithdrawal: 210000 },
  { id: '3', name: 'קרן השתלמות', fundId: '2978756434', fundStatus: 'illiquid', maxWithdrawal: 140000 },
];

function estimateMonthly(amount: number, ratePercent: number, loanMonths: number): number {
  const r = ratePercent / 100 / 12;
  const m = loanMonths;
  if (r === 0) return amount / m;
  return (amount * r * Math.pow(1 + r, m)) / (Math.pow(1 + r, m) - 1);
}

@Component({
  selector: 'app-self-configure-product-selection',
  standalone: true,
  imports: [
    ProductDisplayCardComponent,
    SliderFieldComponent,
    SummaryValueCardComponent,
    ButtonComponent,
  ],
  template: `
    <div dir="rtl" class="flex w-full flex-col items-center gap-8">
      <div class="mx-auto flex w-full max-w-[500px] flex-col items-center">
        <app-slider-field
          label="לכמה חודשים?"
          [value]="loanMonths"
          [min]="14"
          [max]="84"
          (valueChange)="onMonthsChange.emit($event)"
          variant="months"
          hint="יש לבחור בין 14 ל- 84 חודשים"
        />
      </div>

      <div class="flex w-full flex-col items-center gap-4">
        @for (p of products; track p.id) {
          <app-product-display-card
            [product]="p"
            [selected]="selectedIds().has(p.id)"
            (onToggle)="toggleProduct(p.id)"
            [condition]="getOrCreateCondition(p)"
            (conditionChange)="updateCondition(p.id, $event)"
            [estimatedMonthly]="getMonthlyForProduct(p)"
            [loanMonths]="loanMonths"
          />
        }
      </div>

      <div class="mx-auto flex w-full max-w-[600px] flex-col items-center gap-4">
        <div class="flex flex-nowrap justify-center gap-[40px]" dir="rtl">
          <app-summary-value-card label="סכום הלוואה כולל:" [value]="totalLoan()" variant="total" />
          <app-summary-value-card label="החזר משוער כולל:" [value]="totalMonthly()" />
        </div>
        <div class="flex flex-col items-center gap-2 overflow-hidden">
          @if (continueError()) {
            <div
              class="flex w-full items-center justify-center gap-2 overflow-hidden rounded-[4px] bg-[#f7e6e6] px-4 py-3"
              dir="rtl"
              role="alert"
            >
              <img src="assets/images/ErrorRounded.svg" alt="" width="16" height="16" class="size-4 shrink-0" />
              <p class="text-[14px] font-normal text-[#af0404]">{{ continueError() }}</p>
            </div>
          }
          <app-button
            variant="primary"
            (clicked)="handleContinue()"
            className="min-w-[200px]"
          >
            המשך
          </app-button>
        </div>
      </div>
    </div>
  `,
})
export class SelfConfigureProductSelectionComponent {
  @Input() loanMonths = 0;
  @Input() products: ProductItem[] = MOCK_PRODUCTS;
  @Output() onMonthsChange = new EventEmitter<number>();
  @Output() onContinue = new EventEmitter<{ selectedIds: string[]; conditions: ProductConditions[] }>();

  selectedIds = signal<Set<string>>(new Set());
  conditions = signal<Record<string, ProductCondition>>({});
  continueError = signal<string | null>(null);

  totalLoan = computed(() => {
    const ids = this.selectedIds();
    const conds = this.conditions();
    return Array.from(ids).reduce((s, id) => s + (conds[id]?.loanAmount ?? 0), 0);
  });

  totalMonthly = computed(() => {
    const ids = this.selectedIds();
    const conds = this.conditions();
    return Array.from(ids).reduce((s, id) => {
      const c = conds[id];
      if (!c) return s;
      const rate = c.interestType === 'fixed' ? 3.1 : 3.3;
      return s + estimateMonthly(c.loanAmount, rate, this.loanMonths);
    }, 0);
  });

  getOrCreateCondition(p: ProductItem): ProductCondition {
    const c = this.conditions()[p.id];
    if (c) return c;
    return {
      productId: p.id,
      loanAmount: Math.min(10000, p.maxWithdrawal),
      interestType: 'fixed',
      loanType: 'spitzer',
      graceMonths: 6,
      hasGrace: false,
    };
  }

  estimateMonthlyForCond(cond: ProductCondition): number {
    const rate = cond.interestType === 'fixed' ? 3.1 : 3.3;
    return estimateMonthly(cond.loanAmount, rate, this.loanMonths);
  }

  getMonthlyForProduct(p: ProductItem): number {
    if (!this.selectedIds().has(p.id)) return 0;
    const cond = this.getOrCreateCondition(p);
    return this.estimateMonthlyForCond(cond);
  }

  toggleProduct(id: string): void {
    if (this.continueError()) this.continueError.set(null);
    this.selectedIds.update((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  updateCondition(productId: string, c: ProductCondition): void {
    this.conditions.update((prev) => ({ ...prev, [productId]: c }));
  }

  handleContinue(): void {
    const ids = this.selectedIds();
    if (ids.size === 0) {
      this.continueError.set('יש לבחור לפחות מוצר אחד');
      return;
    }
    const conds = this.conditions();
    const products = this.products;
    const conditions: ProductConditions[] = Array.from(ids).map((id) => {
      const c = conds[id] ?? this.getOrCreateCondition(products.find((x) => x.id === id)!);
      return {
        productId: c.productId,
        loanAmount: c.loanAmount,
        interestType: c.interestType,
        loanType: c.loanType,
        graceMonths: c.graceMonths,
        hasGrace: c.hasGrace,
      };
    });
    this.onContinue.emit({ selectedIds: Array.from(ids), conditions });
  }
}
