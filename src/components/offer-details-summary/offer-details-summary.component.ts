import { Component, input, Output, EventEmitter, signal, computed } from '@angular/core';
import type { ProductItem } from '../product-display-card/product-display-card.component';
import type { ScheduleProduct } from '../amortization-schedule/amortization-schedule.component';
import {
  LoanOfferCardComponent,
  type LoanOfferData,
  type LoanOfferInfoContent,
} from '../loan-offer-card/loan-offer-card.component';
import { ActionButtonsComponent } from '../action-buttons/action-buttons.component';
import { SummaryValueCardComponent } from '../summary-value-card/summary-value-card.component';

export interface ProductConditions {
  productId: string;
  loanAmount: number;
  interestType: 'fixed' | 'variable';
  loanType: 'spitzer' | 'balloon' | 'partial_balloon';
  graceMonths?: number;
  hasGrace?: boolean;
}

const LOAN_TYPE_LABELS: Record<string, string> = {
  spitzer: 'שפיצר',
  balloon: 'בלון',
  partial_balloon: 'בלון חלקי',
};

const INFO_LIQUID: LoanOfferInfoContent = {
  title: 'כספים נזילים',
  body: 'אלו כספים שניתן לגשת אליהם במהירות ובקלות, כמו מזומן או כסף בחשבון בנק. הם מאפשרים לבצע רכישות מידיות או לשלם חובות ללא עיכובים.',
};

const INFO_ILLIQUID: LoanOfferInfoContent = {
  title: 'כספים לא נזילים',
  body: 'אלו כספים שאינם ניתנים למשיכה מיידית, כמו כספים בקופות גמל או קרנות השתלמות. גישה אליהם כרוכה בתהליכים ובתנאים מסוימים.',
};

function estimateMonthly(amount: number, months: number, ratePercent: number): number {
  const r = ratePercent / 100 / 12;
  if (r === 0) return amount / months;
  return (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}

type ConditionItem = { condition: ProductConditions; product: ProductItem };

@Component({
  selector: 'app-offer-details-summary',
  standalone: true,
  imports: [LoanOfferCardComponent, ActionButtonsComponent, SummaryValueCardComponent],
  template: `
    <div dir="rtl" class="flex flex-col items-center gap-8">
      <div class="flex flex-col items-center gap-6">
        @if (liquidOffer()) {
          <app-loan-offer-card
            [offer]="liquidOffer()!"
            [isExpanded]="expandedCards()['liquid'] ?? false"
            [infoContent]="INFO_LIQUID"
            [loanMonths]="loanMonths()"
            [summaryMode]="true"
            [monthlyOverride]="liquidMonthly()"
            (toggleExpand)="toggleExpanded('liquid')"
            (onScheduleClick)="handleScheduleClickLiquid()"
          />
        }
        @if (illiquidOffer()) {
          <app-loan-offer-card
            [offer]="illiquidOffer()!"
            [isExpanded]="expandedCards()['illiquid'] ?? false"
            [infoContent]="INFO_ILLIQUID"
            [loanMonths]="loanMonths()"
            [summaryMode]="true"
            [monthlyOverride]="illiquidMonthly()"
            (toggleExpand)="toggleExpanded('illiquid')"
            (onScheduleClick)="handleScheduleClickIlliquid()"
          />
        }
      </div>

      <div class="flex flex-col items-center gap-4">
        <app-summary-value-card label="החזר משוער חודשי:" [value]="totalMonthly()" />
        <app-action-buttons
          primaryLabel="להמשיך עם הצעה זו"
          (onPrimaryClick)="onContinueToBank.emit()"
          primaryMinWidth="256px"
        />
      </div>
    </div>
  `,
})
export class OfferDetailsSummaryComponent {
  products = input<ProductItem[]>([]);
  conditions = input<ProductConditions[]>([]);
  loanMonths = input(0);
  @Output() onContinueToBank = new EventEmitter<void>();
  @Output() onScheduleClick = new EventEmitter<{
    amount: number;
    monthly: number;
    rate: number;
    products?: ScheduleProduct[];
  }>();

  readonly INFO_LIQUID = INFO_LIQUID;
  readonly INFO_ILLIQUID = INFO_ILLIQUID;

  expandedCards = signal<Record<string, boolean>>({});

  private liquidItems = computed(() => {
    const conds = this.conditions();
    const prods = this.products();
    return conds
      .map((c) => {
        const p = prods.find((x) => x.id === c.productId);
        return p?.fundStatus === 'liquid' ? { condition: c, product: p } : null;
      })
      .filter((x): x is ConditionItem => x !== null);
  });

  private illiquidItems = computed(() => {
    const conds = this.conditions();
    const prods = this.products();
    return conds
      .map((c) => {
        const p = prods.find((x) => x.id === c.productId);
        return p?.fundStatus === 'illiquid' ? { condition: c, product: p } : null;
      })
      .filter((x): x is ConditionItem => x !== null);
  });

  liquidOffer = computed(() => {
    const items = this.liquidItems();
    if (items.length === 0) return null;
    return this.buildOffer(items, 'כספים נזילים');
  });

  illiquidOffer = computed(() => {
    const items = this.illiquidItems();
    if (items.length === 0) return null;
    return this.buildOffer(items, 'כספים לא נזילים');
  });

  totalMonthly = computed(() => {
    const conds = this.conditions();
    const prods = this.products();
    return conds.reduce((s, c) => {
      const p = prods.find((x) => x.id === c.productId);
      if (!p) return s;
      const rate = c.interestType === 'fixed' ? 3.1 : 3.3;
      return s + estimateMonthly(c.loanAmount, this.loanMonths(), rate);
    }, 0);
  });

  liquidMonthly = computed(() => {
    return this.liquidItems().reduce((s, x) => {
      const rate = x.condition.interestType === 'fixed' ? 3.1 : 3.3;
      return s + estimateMonthly(x.condition.loanAmount, this.loanMonths(), rate);
    }, 0);
  });

  illiquidMonthly = computed(() => {
    return this.illiquidItems().reduce((s, x) => {
      const rate = x.condition.interestType === 'fixed' ? 3.1 : 3.3;
      return s + estimateMonthly(x.condition.loanAmount, this.loanMonths(), rate);
    }, 0);
  });

  private buildOffer(items: ConditionItem[], titleAccent: string): LoanOfferData {
    const loanAmount = items.reduce((s, x) => s + x.condition.loanAmount, 0);
    const monthly = items.reduce((s, x) => {
      const rate = x.condition.interestType === 'fixed' ? 3.1 : 3.3;
      return s + estimateMonthly(x.condition.loanAmount, this.loanMonths(), rate);
    }, 0);
    const productBreakdown = items.map((x) => ({
      productType: `${x.product.name} | ${x.product.fundId}`,
      amount: x.condition.loanAmount,
    }));
    return {
      titleBase: 'פרטי הלוואה ',
      titleAccent,
      prime: { label: 'משתנה פריים- 3.3%', monthly: Math.round(monthly) },
      fixed: { label: 'קבועה 3.1%', monthly: Math.round(monthly) },
      loanAmount,
      productBreakdown,
    };
  }

  toggleExpanded(key: string): void {
    this.expandedCards.update((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  private handleScheduleClick(items: ConditionItem[]): void {
    if (items.length === 0) return;
    const amount = items.reduce((s, x) => s + x.condition.loanAmount, 0);
    const first = items[0];
    const rate = first.condition.interestType === 'fixed' ? 3.1 : 3.3;
    const monthly = items.reduce((s, x) => {
      const r = x.condition.interestType === 'fixed' ? 3.1 : 3.3;
      return s + estimateMonthly(x.condition.loanAmount, this.loanMonths(), r);
    }, 0);
    const scheduleProducts: ScheduleProduct[] = items.map((x, i) => ({
      id: x.product.id + '-' + i,
      name: `${x.product.name} | ${x.product.fundId}`,
      loanAmount: x.condition.loanAmount,
      annualRatePercent: x.condition.interestType === 'fixed' ? 3.1 : 3.3,
      months: this.loanMonths(),
      graceMonths: x.condition.hasGrace ? (x.condition.graceMonths ?? 2) : 0,
      loanType: LOAN_TYPE_LABELS[x.condition.loanType] ?? 'שפיצר',
    }));
    this.onScheduleClick.emit({ amount, monthly: Math.round(monthly), rate, products: scheduleProducts });
  }

  handleScheduleClickLiquid(): void {
    this.handleScheduleClick(this.liquidItems());
  }

  handleScheduleClickIlliquid(): void {
    this.handleScheduleClick(this.illiquidItems());
  }
}
