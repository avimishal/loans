import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { InfoTooltipComponent } from '../info-tooltip/info-tooltip.component';

export interface Fund {
  id: string;
  name: string;
  amount?: string;
  hasInfo?: boolean;
  hasExistingLoan?: boolean;
  tooltipTitle?: string;
  tooltipBody?: string;
}

@Component({
  selector: 'app-fund-selection-card',
  standalone: true,
  imports: [ButtonComponent, InfoTooltipComponent],
  template: `
    <div class="w-full flex justify-start">
      <div class="w-fit max-w-[500px] md:max-w-[500px] max-w-[315px] rounded-tr-[0px] rounded-tl-[27px] rounded-br-[27px] rounded-bl-[27px] px-[24px] py-[16px] bg-[#EAF1FA]">
        <div class="flex flex-col gap-[8px] items-end">
          <p class="text-right text-[18px] md:text-[18px] text-[16px] leading-normal text-[#262565] whitespace-pre-wrap">
            {{ introText }}
          </p>
          <p class="w-full text-right text-[18px] md:text-[18px] text-[16px] font-bold leading-normal text-[#3c65e3]">
            קופה לבחירה
          </p>
          <div class="flex flex-col gap-[12px] w-full">
            @for (fund of funds; track fund.id) {
              <label class="flex items-center justify-between gap-[8px] cursor-pointer">
                <div class="relative w-[20px] h-[20px] shrink-0">
                  <input
                    type="radio"
                    name="fund-selection"
                    [value]="fund.id"
                    [checked]="selectedFund() === fund.id"
                    (change)="selectedFund.set(fund.id)"
                    class="sr-only"
                  />
                  <div
                    [class]="'w-full h-full rounded-full border-2 flex items-center justify-center transition-colors ' + (selectedFund() === fund.id ? 'border-[#3c65e3]' : 'border-[#020140]')"
                  >
                    @if (selectedFund() === fund.id) {
                      <div class="w-[10px] h-[10px] rounded-full bg-[#3c65e3]"></div>
                    }
                  </div>
                </div>
                <div class="flex flex-1 items-center justify-end gap-[8px] flex-wrap">
                  <span class="text-[18px] md:text-[18px] text-[16px] leading-normal text-[#262565] text-right">
                    {{ fund.amount != null ? 'קופה ' + fund.id + ' – סה״כ צבירה ' + fund.amount + '₪' : fund.name }}
                  </span>
                  @if (fund.hasExistingLoan) {
                    <span class="rounded-[4px] bg-[#020140] px-2 py-0.5 text-[12px] font-normal text-white shrink-0">
                      קיימת הלוואה
                    </span>
                  }
                </div>
                @if (fund.hasInfo) {
                  <app-info-tooltip [title]="fund.tooltipTitle ?? 'מידע על הקופה'" [body]="fund.tooltipBody ?? 'מידע נוסף על הקופה הנבחרת.'" [iconSize]="16"></app-info-tooltip>
                } @else {
                  <div class="w-[16px] h-[16px] shrink-0"></div>
                }
              </label>
            }
          </div>
          <app-button
            variant="primary"
            (clicked)="handleConfirm()"
            [disabled]="!selectedFund()"
            className="w-full md:w-full self-stretch"
          >
            אישור
          </app-button>
        </div>
      </div>
    </div>
  `,
})
export class FundSelectionCardComponent {
  @Input() funds: Fund[] = [];
  @Input() hasExistingLoans = false;
  @Output() onConfirm = new EventEmitter<string>();

  selectedFund = signal<string | null>(null);

  private readonly INTRO_NO_LOANS = `בכל בקשה ניתן למשוך כספים מקופה אחת בלבד.
אל תדאג, בסוף התהליך הדיגיטלי נאפשר לך לבחור
קופה נוספת למשיכה`;
  private readonly INTRO_WITH_LOANS = `הנה רשימת הקופות שיש לך והצבירה בכל אחת.
מאיזה קופה אתה רוצה למשוך את הכסף?`;

  get introText(): string {
    return this.hasExistingLoans ? this.INTRO_WITH_LOANS : this.INTRO_NO_LOANS;
  }

  handleConfirm(): void {
    const id = this.selectedFund();
    if (id) this.onConfirm.emit(id);
  }
}
