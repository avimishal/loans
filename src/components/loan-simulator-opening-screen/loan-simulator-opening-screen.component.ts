import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-loan-simulator-opening-screen',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <section
      class="flex min-h-screen w-full flex-col items-center bg-white px-4 md:px-0"
      dir="rtl"
    >
      <div class="flex w-full max-w-[948px] flex-1 flex-col items-center gap-8 pt-4 md:gap-10 md:pt-8">
        <div class="hidden md:block scale-[0.8]">
          <img
            src="assets/images/Safe.png"
            alt=""
            width="350"
            height="300"
            class="object-contain"
            aria-hidden
          />
        </div>
        <div class="flex w-full flex-col items-center gap-8 md:gap-[72px]">
          <div class="flex w-full flex-col items-center gap-6 md:gap-10">
            <h1 class="text-center text-[32px] font-bold leading-[1.2] text-[var(--color-primary)] md:text-[52px] md:leading-[0.92]">
              קבלת הלוואה מהירה
            </h1>
            <p class="text-center text-[24px] font-normal leading-[1] tracking-[0.32px] text-[var(--color-primary)] md:text-[32px]">
              כנגד מוצרי החיסכון שלך במגדל
            </p>
            <p class="text-center text-[18px] font-normal leading-normal text-[var(--color-primary)] md:text-[24px] md:leading-6">
              נלווה אותך בתהליך הדיגיטלי הכי פשוט ונוח שיש!
            </p>
            <p class="text-center text-[18px] font-normal leading-normal text-[var(--color-primary)] md:text-[24px] md:leading-6">
              נגדיר את סכום ההלוואה ופרטי חשבון הבנק ונשגר את הבקשה.
            </p>
          </div>

          <div class="flex w-full flex-col items-center gap-6">
            <p class="max-w-[620px] text-center text-[18px] font-bold leading-normal text-[var(--color-primary)]">
              לאחר אישור, הכסף יועבר אליך תוך 4 ימי עסקים בלבד
            </p>

            <div class="flex w-full flex-col items-center justify-center gap-4 md:flex-row md:gap-4">
              <app-button variant="primary" (clicked)="onStart.emit()">
                הבנתי, בואו נתחיל
              </app-button>
              @if (showBackButton) {
                <app-button variant="secondary" (clicked)="onBackToHome.emit()">
                  חזרה לעמוד הבית
                </app-button>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class LoanSimulatorOpeningScreenComponent {
  @Input() showBackButton = false;
  @Output() onStart = new EventEmitter<void>();
  @Output() onBackToHome = new EventEmitter<void>();
}
