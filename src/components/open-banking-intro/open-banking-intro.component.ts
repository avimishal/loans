import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ActionButtonsComponent } from '../action-buttons/action-buttons.component';

@Component({
  selector: 'app-open-banking-intro',
  standalone: true,
  imports: [ActionButtonsComponent],
  template: `
    <div dir="rtl" class="flex flex-col gap-8">
      <div class="flex flex-col gap-8 rounded-[12px] bg-white p-6 md:p-8">
        <div class="flex flex-col items-center gap-6">
          <img
            src="assets/images/treasur 1.png"
            alt=""
            width="360"
            height="280"
            class="h-[200px] w-[280px] object-contain md:h-[280px] md:w-[360px]"
          />
          <div class="flex max-w-[665px] flex-col items-center gap-2 text-center">
            <p class="text-[20px] font-normal leading-normal text-[var(--color-primary)]">
              מהיום אנו מאפשרים לך לקבל הלוואה דיגיטלית ללא צורך במילוי פרטים ומסמכים,
            </p>
            <p class="text-[24px] font-bold text-[var(--color-primary)]">איך אנחנו עושים את זה?</p>
            <p class="text-[20px] font-normal leading-normal text-[var(--color-primary)]">פשוט מאוד!</p>
            <p class="text-[20px] font-normal leading-normal text-[var(--color-primary)]">
              בלחיצה על כפתור ״מאשר״ נעביר אותך לשירות בנקאות פתוחה של Open Finance ודרכם נקבל מהבנק שלך רק
              את הפרטים הנחוצים לנו כדי לאשר את ההלוואה במהירות.
            </p>
          </div>
        </div>

        <app-action-buttons
          primaryLabel="מאשר"
          (onPrimaryClick)="onConfirm.emit()"
          secondaryLabel="ביטול"
          (onSecondaryClick)="onCancel.emit()"
          primaryMinWidth="180px"
        />
      </div>
    </div>
  `,
})
export class OpenBankingIntroComponent {
  @Input() loanAmount = 0;
  @Input() loanMonths = 0;
  @Output() onConfirm = new EventEmitter<void>();
  @Output() onCancel = new EventEmitter<void>();
}
