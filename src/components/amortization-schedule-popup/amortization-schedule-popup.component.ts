import { Component, EventEmitter, Input, Output, computed, input } from '@angular/core';
import { PopupComponent } from '../popup/popup.component';
import {
  AmortizationScheduleComponent,
  ScheduleProduct,
} from '../amortization-schedule/amortization-schedule.component';

@Component({
  selector: 'app-amortization-schedule-popup',
  standalone: true,
  imports: [PopupComponent, AmortizationScheduleComponent],
  template: `
    <app-popup
      [isOpen]="isOpen"
      [maxWidth]="'780px'"
      (onClose)="onClose.emit()"
    >
      <app-amortization-schedule
        [products]="resolvedProducts()"
        primaryButtonLabel="אפשר להמשיך"
        (onPrimaryButtonClick)="handlePrimaryClick()"
      />
    </app-popup>
  `,
})
export class AmortizationSchedulePopupComponent {
  @Input() isOpen = false;
  @Input() loanAmount = 0;
  @Input() monthlyPayment = 0;
  @Input() annualRatePercent = 2.8;
  @Input() months = 17;
  @Input() graceMonths = 2;
  products = input<ScheduleProduct[]>([]);
  @Output() onClose = new EventEmitter<void>();

  resolvedProducts = computed<ScheduleProduct[]>(() => {
    const prop = this.products();
    if (prop && prop.length > 0) return prop;
    return [
      {
        id: 'default',
        name: 'הלוואה',
        loanAmount: this.loanAmount,
        annualRatePercent: this.annualRatePercent,
        months: this.months,
        graceMonths: this.graceMonths,
        loanType: 'שפיצר',
      },
    ];
  });

  handlePrimaryClick(): void {
    this.onClose.emit();
  }
}
