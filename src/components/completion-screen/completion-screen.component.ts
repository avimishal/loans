import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-completion-screen',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <div dir="rtl" class="flex flex-col items-center gap-12">
      <div class="flex max-w-[665px] flex-col items-center gap-8 text-center">
        <img
          src="assets/images/Envelope animation.png"
          alt=""
          width="128"
          height="128"
          class="object-contain"
          aria-hidden
        />
        <h2 class="text-[32px] font-bold text-[var(--color-primary)] md:text-[40px]">
          זהו, סיימנו
        </h2>
        <p class="max-w-[600px] text-[18px] font-normal leading-[1.6] text-[var(--color-primary)]">
          ההלוואה תכנס לחשבונך ב-3 ימי העסקים הקרובים. חשוב! ההלוואה תועבר במידה וכל הנתונים
          שהזנת נכונים. במידה שניתקל בבעיה בהפקת ההלוואה, נדאג לעדכנך ב-sms
        </p>

        <div class="flex flex-col items-center gap-4 text-[18px] font-normal text-[var(--color-primary)]">
          @if (showDownloadForm) {
            <p>
              להורדת טופס הבקשה לחץ
              <button
                type="button"
                (click)="onDownloadForm.emit()"
                class="font-medium text-[#3c65e3] hover:underline"
              >
                כאן
              </button>
            </p>
          }
          @if (showAmortizationSchedule) {
            <p>
              ללוח סילוקין לחץ
              <button
                type="button"
                (click)="onAmortizationSchedule.emit()"
                class="font-medium text-[#3c65e3] hover:underline"
              >
                כאן
              </button>
            </p>
          }
        </div>

        @if (showPersonalArea) {
          <app-button
            variant="primary"
            (clicked)="onPersonalArea.emit()"
            class="min-w-[200px]"
          >
            לאיזור האישי
          </app-button>
        }
      </div>

      @if (showAnotherLoan) {
        <div class="mt-6 flex w-full max-w-[665px] flex-col items-center gap-[40px] md:flex-row md:items-start md:gap-[40px]">
          <div class="flex shrink-0 order-2 md:order-1">
            <img
              src="assets/images/man.png"
              alt=""
              width="200"
              height="180"
              class="object-contain"
              aria-hidden
            />
          </div>
          <div class="flex flex-1 min-w-0 flex-col items-center gap-4 p-6 text-center md:order-2 md:items-start md:text-right">
            <h3 class="text-[24px] font-bold text-[var(--color-primary)]">
              צריך הלוואה נוספת?
            </h3>
            <p class="text-[18px] font-normal leading-[1.6] text-[var(--color-primary)]">
              יש לנו שיתוף פעולה שיכול לעזור לך
            </p>
            <app-button
              variant="secondary"
              (clicked)="onAnotherLoan.emit()"
              class="min-w-[200px]"
            >
              להלוואה נוספת
            </app-button>
          </div>
        </div>
      }
    </div>
  `,
})
export class CompletionScreenComponent {
  @Input() loanAmount = 0;
  @Input() loanMonths = 0;
  @Input() monthlyPayment = 0;
  @Input() showDownloadForm = false;
  @Input() showAmortizationSchedule = false;
  @Input() showPersonalArea = false;
  @Input() showAnotherLoan = false;
  @Output() onPersonalArea = new EventEmitter<void>();
  @Output() onDownloadForm = new EventEmitter<void>();
  @Output() onAmortizationSchedule = new EventEmitter<void>();
  @Output() onAnotherLoan = new EventEmitter<void>();
}
