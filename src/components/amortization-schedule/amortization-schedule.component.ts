import {
  Component,
  EventEmitter,
  Input,
  Output,
  signal,
  computed,
  effect,
  SimpleChanges,
  OnChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button.component';
import { InfoTooltipComponent } from '../info-tooltip/info-tooltip.component';
import { RadioComponent } from '../radio/radio.component';

export interface ScheduleProduct {
  id: string;
  name: string;
  loanAmount: number;
  annualRatePercent: number;
  months: number;
  graceMonths: number;
  loanType: string;
}

export interface ScheduleRow {
  chargeDate: string;
  principalCharge: number;
  interestCharge: number;
  totalCharge: number;
  remainingTotal: number;
}

function generateSchedule(
  loanAmount: number,
  annualRatePercent: number,
  months: number,
  graceMonths: number
): ScheduleRow[] {
  const rows: ScheduleRow[] = [];
  const monthlyRate = annualRatePercent / 100 / 12;
  let remaining = loanAmount;

  const paymentMonths = months - graceMonths;
  if (paymentMonths <= 0) return rows;

  const pmt =
    (remaining * monthlyRate * Math.pow(1 + monthlyRate, paymentMonths)) /
    (Math.pow(1 + monthlyRate, paymentMonths) - 1);

  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() + graceMonths);

  for (let i = 0; i < paymentMonths; i++) {
    const interestCharge = remaining * monthlyRate;
    const principalCharge = pmt - interestCharge;
    remaining = Math.max(0, remaining - principalCharge);

    const payDate = new Date(startDate);
    payDate.setMonth(payDate.getMonth() + i);

    rows.push({
      chargeDate: payDate.toLocaleDateString('he-IL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      principalCharge: Math.round(principalCharge * 100) / 100,
      interestCharge: Math.round(interestCharge * 100) / 100,
      totalCharge: Math.round(pmt * 100) / 100,
      remainingTotal: Math.round(remaining * 100) / 100,
    });
  }
  return rows;
}

@Component({
  selector: 'app-amortization-schedule',
  standalone: true,
  imports: [CommonModule, ButtonComponent, InfoTooltipComponent, RadioComponent],
  template: `
    @if (productsSignal().length > 0) {
    <div dir="rtl" class="flex flex-col gap-6">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-right text-[24px] font-bold text-[var(--color-primary)]">
          לוח סילוקין
        </h2>
        @if (singleProduct && selectedProduct()) {
          <span class="text-[16px] text-[#5E5D9A]">{{ selectedProduct()!.name }}</span>
        }
      </div>

      @if (!singleProduct) {
        <div class="flex flex-wrap gap-4">
          @for (p of productsSignal(); track p.id) {
            <app-radio
              [value]="p.id"
              [label]="p.name"
              name="amortization-product"
              [checked]="selectedProductId() === p.id"
              (change)="selectedProductId.set(p.id)"
              variant="card"
            />
          }
        </div>
      }

      <div class="rounded-[12px] p-6">
        <div class="relative mb-4 flex items-center justify-center">
          <button
            type="button"
            (click)="handleDownload()"
            class="absolute end-0 flex items-center gap-2 text-[16px] font-bold text-[#262565CC] hover:underline"
          >
            להורדה
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 5v14M5 12l7 7 7-7"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <div class="text-center">
            <p class="text-[16px] text-[#5E5D9A]">סכום לתשלום</p>
            <p class="text-[20px] font-bold text-[var(--color-primary)]">
              ₪{{ formatNum(totalToPay()) }}
            </p>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-x-4 gap-y-4 rounded-[12px] bg-[#F4F8FC] p-4 md:grid-cols-[minmax(180px,1.3fr)_1fr_1fr_1fr]">
          <div class="min-w-0">
            <p class="whitespace-nowrap text-[14px] text-[#5E5D9A]">
              שיעור ריבית נומינלית שנתית
            </p>
            <div class="flex flex-nowrap items-center gap-2">
              <p class="shrink-0 text-[18px] font-bold text-[var(--color-primary)]">
                {{ selectedProduct()?.annualRatePercent }}%
              </p>
              <app-info-tooltip
                title="שיעור ריבית נומינלית שנתית"
                body="זהו שיעור הריבית השנתי שעל פיו מחושבים תשלומי ההחזר. הריבית מוצגת באחוזים ומהווה מדד להערכת עלות ההלוואה."
                triggerVariant="status"
              />
            </div>
          </div>
          <div>
            <p class="text-[14px] text-[#5E5D9A]">סוג הלוואה</p>
            <p class="text-[16px] font-bold text-[var(--color-primary)]">
              {{ selectedProduct()?.loanType }}
            </p>
          </div>
          <div>
            <p class="text-[14px] text-[#5E5D9A]">מספר חודשי החזר</p>
            <p class="text-[16px] font-bold text-[var(--color-primary)]">
              {{ selectedProduct()?.months }}
            </p>
          </div>
          <div>
            <p class="text-[14px] text-[#5E5D9A]">מספר חודשי גרייס</p>
            <p class="text-[16px] font-bold text-[var(--color-primary)]">
              {{ selectedProduct()?.graceMonths }}
            </p>
          </div>
        </div>
      </div>

      <div class="overflow-x-auto rounded-[12px] border border-[#E1E9F3]">
        <table class="w-full min-w-[500px] text-right">
          <thead>
            <tr class="border-b border-[#E1E9F3] bg-[#F4F8FC]">
              <th class="p-3 text-[16px] font-bold text-[var(--color-primary)]">תאריך חיוב</th>
              <th class="p-3 text-[16px] font-bold text-[var(--color-primary)]">חיוב קרן</th>
              <th class="p-3 text-[16px] font-bold text-[var(--color-primary)]">חיוב ריביתי</th>
              <th class="p-3 text-[16px] font-bold text-[var(--color-primary)]">סה"כ חיוב</th>
              <th class="p-3 text-[16px] font-bold text-[var(--color-primary)]">סה"כ נותר לתשלום</th>
            </tr>
          </thead>
          <tbody>
            @for (row of schedule(); track $index) {
              <tr class="border-b border-[#E1E9F3] last:border-b-0">
                <td class="p-3 text-[16px] text-[var(--color-primary)]">{{ row.chargeDate }}</td>
                <td class="p-3 text-[16px] text-[var(--color-primary)]">
                  {{ formatCurrency(row.principalCharge) }}
                </td>
                <td class="p-3 text-[16px] text-[var(--color-primary)]">
                  {{ formatCurrency(row.interestCharge) }}
                </td>
                <td class="p-3 text-[16px] text-[var(--color-primary)]">
                  {{ formatCurrency(row.totalCharge) }}
                </td>
                <td class="p-3 text-[16px] text-[var(--color-primary)]">
                  {{ formatCurrency(row.remainingTotal) }}
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      @if (onPrimaryButtonClick) {
        <div class="flex justify-center">
          <app-button
            variant="primary"
            (clicked)="onPrimaryButtonClick.emit()"
            class="w-full md:max-w-[400px]"
          >
            {{ primaryButtonLabel }}
          </app-button>
        </div>
      }
    </div>
    }
  `,
})
export class AmortizationScheduleComponent implements OnChanges {
  @Input() products: ScheduleProduct[] = [];
  @Input() primaryButtonLabel = 'אפשר להמשיך';
  @Output() onDownload = new EventEmitter<{ schedule: ScheduleRow[]; product: ScheduleProduct }>();
  @Output() onPrimaryButtonClick = new EventEmitter<void>();

  productsSignal = signal<ScheduleProduct[]>([]);
  selectedProductId = signal('');

  selectedProduct = computed(() => {
    const prods = this.productsSignal();
    return prods.find((p) => p.id === this.selectedProductId()) ?? prods[0];
  });

  schedule = computed(() => {
    const p = this.selectedProduct();
    if (!p) return [];
    return generateSchedule(
      p.loanAmount,
      p.annualRatePercent,
      p.months,
      p.graceMonths
    );
  });

  totalToPay = computed(() =>
    this.schedule().reduce((s, r) => s + r.totalCharge, 0)
  );

  get singleProduct(): boolean {
    return this.productsSignal().length === 1;
  }

  constructor() {
    effect(() => {
      const prods = this.productsSignal();
      const firstId = prods[0]?.id ?? '';
      this.selectedProductId.update((prev) =>
        prods.some((p) => p.id === prev) ? prev : firstId
      );
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['products']) {
      this.productsSignal.set(this.products);
    }
  }

  formatCurrency(v: number): string {
    return new Intl.NumberFormat('he-IL', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(v) + ' ₪';
  }

  formatNum(v: number): string {
    return new Intl.NumberFormat('he-IL').format(Math.round(v));
  }

  handleDownload(): void {
    const p = this.selectedProduct();
    const sched = this.schedule();
    if (!p) return;
    if (this.onDownload.observed) {
      this.onDownload.emit({ schedule: sched, product: p });
      return;
    }
    const headers = ['תאריך חיוב', 'חיוב קרן', 'חיוב ריביתי', 'סה"כ חיוב', 'סה"כ נותר לתשלום'];
    const csv =
      headers.join(',') +
      '\n' +
      sched
        .map((r) =>
          [r.chargeDate, r.principalCharge, r.interestCharge, r.totalCharge, r.remainingTotal].join(',')
        )
        .join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'loan-schedule.csv';
    a.click();
    URL.revokeObjectURL(url);
  }
}
