import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { InfoTooltipComponent } from '../info-tooltip/info-tooltip.component';

export interface LoanOfferProductBreakdown {
  productType: string;
  amount: number;
}

export interface LoanOfferData {
  titleBase: string;
  titleAccent: string;
  prime: { label: string; monthly: number };
  fixed: { label: string; monthly: number };
  loanAmount: number;
  productBreakdown: LoanOfferProductBreakdown[];
}

export const LOAN_OFFER_DATA_VARIANTS: Record<string, LoanOfferData> = {
  liquid: {
    titleBase: 'פרטי הלוואה ',
    titleAccent: 'כספים נזילים',
    prime: { label: 'משתנה פריים- 3.3%', monthly: 2300 },
    fixed: { label: 'קבועה - 3%', monthly: 2200 },
    loanAmount: 42200,
    productBreakdown: [
      { productType: 'קרן השתלמות', amount: 22200 },
      { productType: 'קופת גמל להשקעה', amount: 20000 },
    ],
  },
  illiquid: {
    titleBase: 'פרטי הלוואה ',
    titleAccent: 'כספים לא נזילים',
    prime: { label: 'משתנה פריים- 3.3%', monthly: 1200 },
    fixed: { label: 'קבועה 3.1%', monthly: 1100 },
    loanAmount: 7800,
    productBreakdown: [{ productType: 'קרן השתלמות', amount: 7800 }],
  },
  illiquidFunds: {
    titleBase: 'פרטי הלוואה ',
    titleAccent: 'כספים לא נזילים',
    prime: { label: 'משתנה פריים- 3.3%', monthly: 1200 },
    fixed: { label: 'קבועה 3.1%', monthly: 1100 },
    loanAmount: 7800,
    productBreakdown: [{ productType: 'קרן השתלמות', amount: 7800 }],
  },
  illiquid2products: {
    titleBase: 'פרטי הלוואה ',
    titleAccent: 'כספים לא נזילים',
    prime: { label: 'משתנה פריים- 3.3%', monthly: 2300 },
    fixed: { label: 'קבועה 3.1%', monthly: 2200 },
    loanAmount: 50000,
    productBreakdown: [
      { productType: 'קרן השתלמות', amount: 26000 },
      { productType: 'קופת גמל להשקעה', amount: 24000 },
    ],
  },
};

export interface LoanOfferInfoContent {
  title: string;
  body: string;
}

@Component({
  selector: 'app-loan-offer-card',
  standalone: true,
  imports: [ButtonComponent, InfoTooltipComponent],
  template: `
    <div class="relative w-full max-w-[606px] rounded-[12px] border border-[var(--color-primary)] bg-white p-6 shadow-[0px_0px_12px_0px_rgba(0,0,0,0.08)] md:p-8">
      <div class="flex flex-col gap-4">
        <div class="relative flex flex-col items-center">
          <div class="flex items-center justify-center gap-2" dir="rtl">
            <h3 class="text-center text-[20px] text-[var(--color-primary)]">
              <span class="font-normal">{{ offer.titleBase }}</span>
              <span class="font-bold">{{ offer.titleAccent }}</span>
            </h3>
            <app-info-tooltip [title]="infoContent.title" [body]="infoContent.body"></app-info-tooltip>
          </div>
          @if (!summaryMode) {
            <p class="mt-1 text-center text-[14px] font-normal text-[var(--color-primary)]">יש לבחור את סוג הריבית</p>
          }
        </div>
        @if (!summaryMode) {
          <div class="flex gap-3" dir="rtl">
            <label [class]="'flex flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[8px] px-3 py-2.5 transition-all ' + (selectedRate === 'fixed' ? 'border-2 border-[var(--color-primary)] shadow-[0px_0px_11px_0px_rgba(0,0,0,0.15)]' : 'border border-[#E1E9F3] bg-white shadow-[0px_0px_11px_0px_rgba(0,0,0,0.08)]')">
              <div class="flex w-full items-center gap-1.5">
                <input type="radio" [name]="offer.titleBase + offer.titleAccent" [checked]="selectedRate === 'fixed'" (change)="rateChange.emit('fixed')" class="size-4 shrink-0 accent-[var(--color-primary)]" />
                <span class="flex-1 text-right text-[14px] leading-tight text-[var(--color-primary)]">{{ offer.fixed.label }}</span>
                <span (click)="$event.stopPropagation()" class="shrink-0"><app-info-tooltip title="ריבית קבועה" body="ריבית קבועה מבטיחה תשלום חודשי צפוי לאורך כל תקופת ההלוואה."></app-info-tooltip></span>
              </div>
            </label>
            <label [class]="'flex flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[8px] border px-3 py-2.5 transition-colors ' + (selectedRate === 'prime' ? 'border-[var(--color-primary)] bg-[#f4f8fc]' : 'border-[#E1E9F3] bg-white')">
              <div class="flex w-full items-center gap-1.5">
                <input type="radio" [name]="offer.titleBase + offer.titleAccent" [checked]="selectedRate === 'prime'" (change)="rateChange.emit('prime')" class="size-4 shrink-0 accent-[var(--color-primary)]" />
                <span class="flex-1 text-right text-[14px] leading-tight text-[var(--color-primary)]">{{ offer.prime.label }}</span>
                <span (click)="$event.stopPropagation()" class="shrink-0"><app-info-tooltip title="ריבית משתנה פריים" body="ריבית משתנה לפי פריים עשויה להשתנות לאורך התקופה."></app-info-tooltip></span>
              </div>
            </label>
          </div>
        }
        <div class="flex flex-col items-center gap-4 p-4 md:gap-5">
          <div class="flex w-full max-w-[480px] flex-wrap justify-center gap-4 md:gap-6" dir="rtl">
            <div class="flex flex-1 min-w-[90px] flex-col items-center gap-1 text-center">
              <p class="text-[13px] font-normal leading-tight text-[rgba(38,37,101,0.8)]">סכום הלוואה</p>
              <p class="text-[17px] font-normal leading-tight text-[var(--color-primary)]">{{ formatCurrency(offer.loanAmount) }}</p>
            </div>
            <div class="flex flex-1 min-w-[90px] flex-col items-center gap-1 text-center">
              <p class="text-[13px] font-normal leading-tight text-[rgba(38,37,101,0.8)]">החזר חודשי משוער</p>
              <p class="text-[17px] font-normal leading-tight text-[var(--color-primary)]">{{ formatCurrency(monthly) }}</p>
            </div>
            <div class="flex flex-1 min-w-[90px] flex-col items-center justify-start gap-1 text-center">
              <p class="w-full text-center text-[13px] font-normal leading-tight text-[rgba(38,37,101,0.8)]">סיום ההלוואה</p>
              <p class="w-full text-center text-[17px] font-normal leading-tight text-[var(--color-primary)]">{{ endDateStr }}</p>
              @if (onScheduleClick) {
                <button type="button" (click)="onScheduleClick.emit()" class="mt-0.5 self-center text-[13px] font-normal text-[#3c65e3] hover:underline">לוח סילוקין</button>
              }
            </div>
          </div>
          @if (isExpanded && offer.productBreakdown.length > 0) {
            <div class="flex flex-col items-center gap-4 md:gap-5">
              @for (row of offer.productBreakdown; track $index) {
                <div class="flex w-full max-w-[480px] flex-wrap justify-center gap-4 md:gap-6" dir="rtl">
                  <div class="flex flex-1 min-w-[90px] flex-col items-center gap-1 text-center">
                    <p class="text-[13px] font-normal leading-tight text-[rgba(38,37,101,0.8)]">סוג מוצר</p>
                    <p class="text-[17px] font-normal leading-tight text-[var(--color-primary)]">{{ row.productType }}</p>
                  </div>
                  <div class="flex flex-1 min-w-[90px] flex-col items-center gap-1 text-center">
                    <p class="text-[13px] font-normal leading-tight text-[rgba(38,37,101,0.8)]">סכום הלוואה</p>
                    <p class="text-[17px] font-normal leading-tight text-[var(--color-primary)]">{{ formatCurrency(row.amount) }}</p>
                  </div>
                  <div class="flex flex-1 min-w-[90px] flex-col items-center gap-1 text-center">
                    <p class="w-full text-center text-[13px] font-normal leading-tight text-[rgba(38,37,101,0.8)]">סיום ההלוואה</p>
                    <p class="text-[17px] font-normal leading-tight text-[var(--color-primary)]">{{ endDateStr }}</p>
                  </div>
                </div>
              }
            </div>
          }
        </div>
        <app-button variant="link" (clicked)="toggleExpand.emit()" className="self-center">
          {{ isExpanded ? 'הצג פחות' : 'מידע נוסף' }}
        </app-button>
      </div>
    </div>
  `,
})
export class LoanOfferCardComponent {
  @Input() offer!: LoanOfferData;
  @Input() selectedRate: 'prime' | 'fixed' = 'fixed';
  @Input() isExpanded = false;
  @Input() infoContent!: LoanOfferInfoContent;
  @Input() loanMonths = 0;
  @Input() summaryMode = false;
  @Input() monthlyOverride?: number;
  @Output() rateChange = new EventEmitter<'prime' | 'fixed'>();
  @Output() toggleExpand = new EventEmitter<void>();
  @Output() onScheduleClick = new EventEmitter<void>();

  get monthly(): number {
    if (this.summaryMode && this.monthlyOverride !== undefined) return this.monthlyOverride;
    return this.selectedRate === 'prime' ? this.offer.prime.monthly : this.offer.fixed.monthly;
  }
  get endDateStr(): string {
    const d = new Date();
    d.setMonth(d.getMonth() + this.loanMonths);
    return d.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: '2-digit' }).replace(/\u200f/g, '');
  }
  formatCurrency(v: number): string {
    return new Intl.NumberFormat('he-IL').format(v) + ' ₪';
  }
}
