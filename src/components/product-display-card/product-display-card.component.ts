import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CheckboxComponent } from '../checkbox/checkbox.component';
import { FormFieldComponent } from '../form-field/form-field.component';
import { InfoTooltipComponent } from '../info-tooltip/info-tooltip.component';
import { RadioComponent } from '../radio/radio.component';

export interface ProductItem {
  id: string;
  name: string;
  fundId: string;
  fundStatus: 'liquid' | 'illiquid';
  maxWithdrawal: number;
}

export interface ProductCondition {
  productId: string;
  loanAmount: number;
  interestType: 'fixed' | 'variable';
  loanType: 'spitzer' | 'balloon' | 'partial_balloon';
  graceMonths: number;
  hasGrace: boolean;
}

const INTEREST_OPTIONS = [
  { value: 'fixed' as const, label: 'קבועה 3.1%', tooltip: { title: 'ריבית קבועה', body: 'ריבית קבועה מבטיחה תשלום חודשי צפוי.' } },
  { value: 'variable' as const, label: 'משתנה פריים- 3.3%', tooltip: { title: 'ריבית משתנה פריים', body: 'ריבית משתנה לפי פריים עשויה להשתנות.' } },
];
const LOAN_TYPE_OPTIONS = [
  { value: 'spitzer' as const, label: 'שפיצר' },
  { value: 'balloon' as const, label: 'בלון' },
  { value: 'partial_balloon' as const, label: 'בלון חלקי' },
];
const GRACE_MONTHS_OPTIONS = [1, 2, 3, 4, 5, 6, 12];

@Component({
  selector: 'app-product-display-card',
  standalone: true,
  imports: [CheckboxComponent, FormFieldComponent, InfoTooltipComponent, RadioComponent],
  template: `
    <div dir="rtl" class="flex w-full min-w-0 flex-col gap-4 rounded-[12px] border border-[#E1E9F3] bg-white p-6 shadow-[0px_0px_12px_0px_rgba(0,0,0,0.08)] md:min-w-[720px]">
      <div class="grid w-full grid-cols-1 gap-4 overflow-hidden md:grid-cols-[1fr_auto_auto_auto] md:gap-6">
        <label class="flex min-w-0 cursor-pointer items-start gap-3 overflow-hidden text-right">
          <app-checkbox [checked]="selected" (checkedChange)="onToggle.emit()" [size]="20" className="mt-1 shrink-0"></app-checkbox>
          <div class="min-w-0 flex-1 overflow-hidden">
            <p class="text-[14px] font-normal text-[#5E5D9A]">מוצר</p>
            <p class="break-words text-[16px] font-bold text-[var(--color-primary)]">{{ product.name }} | {{ product.fundId }}</p>
          </div>
        </label>
        <div class="flex shrink-0 flex-col text-right">
          <p class="text-[14px] font-normal text-[#5E5D9A]">סטטוס הכספים</p>
          <div class="flex items-center justify-start gap-2">
            <span [class]="'text-[16px] font-bold text-right ' + (product.fundStatus === 'liquid' ? 'text-[var(--color-accent-blue)]' : 'text-[var(--color-primary)]')">
              {{ product.fundStatus === 'liquid' ? 'נזילים' : 'לא נזילים' }}
            </span>
            <app-info-tooltip [title]="fundStatusTooltip.title" [body]="fundStatusTooltip.body"></app-info-tooltip>
          </div>
        </div>
        <div class="flex shrink-0 flex-col text-right">
          <p class="whitespace-nowrap text-[14px] font-normal text-[#5E5D9A]">סכום מקסימאלי למשיכה</p>
          <p class="text-[16px] font-bold text-[var(--color-primary)]">{{ formatCurrency(product.maxWithdrawal) }}</p>
        </div>
        <div class="flex shrink-0 flex-col items-center justify-center rounded-[4px] bg-[#eaf1fa] px-4 py-3 text-center">
          <p class="whitespace-nowrap text-[14px] font-normal text-[#5E5D9A]">החזר חודשי משוער</p>
          <p class="text-[18px] font-bold text-[var(--color-primary)]">{{ formatCurrency(Math.round(estimatedMonthly)) }}</p>
        </div>
      </div>
      @if (showExpanded) {
        <div class="mt-4 flex flex-col gap-6 pt-6" [class]="selected ? 'animate-div-in' : 'animate-div-out'">
          <div class="flex flex-col gap-6 md:flex-row md:flex-nowrap md:items-start md:gap-8">
            <div class="min-w-0 flex-1">
              <app-form-field
                label="סכום הלוואה"
                [value]="String(condition.loanAmount || '')"
                (valueChange)="updateCond({ loanAmount: Number($event) || 0 })"
                [placeholder]="'עד ' + formatCurrency(product.maxWithdrawal)"
                [error]="condition.loanAmount > product.maxWithdrawal ? 'הסכום חורג מהסכום המקסימאלי למשיכה' : undefined"
              ></app-form-field>
            </div>
            <div class="min-w-[180px] flex-1">
              <div class="mb-2 flex items-center gap-2">
                <p class="text-[14px] font-normal text-[#5E5D9A]">ריבית</p>
                <app-info-tooltip title="ריבית" body="ריבית קבועה או משתנה."></app-info-tooltip>
              </div>
              <div class="flex flex-col gap-2 md:flex-row md:flex-nowrap md:gap-4">
                @for (opt of INTEREST_OPTIONS; track opt.value) {
                  <app-radio
                    [value]="opt.value"
                    [label]="opt.label"
                    [name]="'interest-' + product.id"
                    [checked]="condition.interestType === opt.value"
                    (change)="updateCond({ interestType: opt.value })"
                    variant="minimal"
                    [tooltip]="opt.tooltip"
                  ></app-radio>
                }
              </div>
            </div>
          </div>
          <div class="flex flex-col gap-6 md:flex-row md:flex-nowrap md:items-start md:gap-8">
            <div class="min-w-0 flex-1">
              <div class="mb-2 flex items-center gap-2">
                <p class="text-[14px] font-normal text-[#5E5D9A]">סוג הלוואה</p>
                <app-info-tooltip title="סוג הלוואה" body="שפיצר, בלון או בלון חלקי."></app-info-tooltip>
              </div>
              <div class="flex flex-col gap-2 md:flex-row md:flex-nowrap md:gap-4">
                @for (opt of LOAN_TYPE_OPTIONS; track opt.value) {
                  <app-radio
                    [value]="opt.value"
                    [label]="opt.label"
                    [name]="'loanType-' + product.id"
                    [checked]="condition.loanType === opt.value"
                    (change)="updateCond({ loanType: opt.value })"
                    variant="minimal"
                  ></app-radio>
                }
              </div>
            </div>
            <div class="min-w-0 flex-1 flex flex-col gap-4">
              <div class="mb-2 flex items-center gap-2">
                <p class="text-[14px] font-normal text-[#5E5D9A]">גרייס</p>
                <app-info-tooltip title="גרייס" body="תקופת דחייה."></app-info-tooltip>
              </div>
              <div class="flex flex-col gap-2 md:flex-row md:flex-nowrap md:gap-4">
                <app-radio value="yes" label="כן" [name]="'grace-' + product.id" [checked]="condition.hasGrace" (change)="updateCond({ hasGrace: true })" variant="minimal"></app-radio>
                <app-radio value="no" label="ללא" [name]="'grace-' + product.id" [checked]="!condition.hasGrace" (change)="updateCond({ hasGrace: false })" variant="minimal"></app-radio>
              </div>
              @if (condition.hasGrace) {
                <app-form-field
                  label="כמה חודשים של דחייה?"
                  [value]="String(condition.graceMonths)"
                  (valueChange)="updateCond({ graceMonths: Number($event) })"
                  type="dropdown"
                  [options]="graceOptions"
                  placeholder="בחר"
                ></app-form-field>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class ProductDisplayCardComponent {
  @Input() product!: ProductItem;
  @Input() selected = false;
  @Input() condition!: ProductCondition;
  @Input() estimatedMonthly = 0;
  @Input() loanMonths = 0;
  @Output() onToggle = new EventEmitter<void>();
  @Output() conditionChange = new EventEmitter<ProductCondition>();

  readonly Math = Math;
  readonly String = String;
  readonly Number = Number;
  readonly INTEREST_OPTIONS = INTEREST_OPTIONS;
  readonly LOAN_TYPE_OPTIONS = LOAN_TYPE_OPTIONS;

  private readonly FUND_STATUS_TOOLTIPS: Record<string, { title: string; body: string }> = {
    liquid: { title: 'כספים נזילים', body: 'אלו כספים שניתן לגשת אליהם במהירות ובקלות.' },
    illiquid: { title: 'כספים לא נזילים', body: 'אלו כספים שאינם ניתנים למשיכה מיידית.' },
  };

  readonly graceOptions = GRACE_MONTHS_OPTIONS.map((m) => ({ value: String(m), label: m + ' חודשים' }));

  get fundStatusTooltip(): { title: string; body: string } {
    return this.FUND_STATUS_TOOLTIPS[this.product.fundStatus] ?? { title: '', body: '' };
  }
  get showExpanded(): boolean {
    return this.selected;
  }

  formatCurrency(v: number): string {
    return new Intl.NumberFormat('he-IL').format(v) + ' ₪';
  }
  updateCond(upd: Partial<ProductCondition>): void {
    this.conditionChange.emit({ ...this.condition, ...upd });
  }
}
