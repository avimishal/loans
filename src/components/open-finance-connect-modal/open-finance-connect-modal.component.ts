import {
  Component,
  EventEmitter,
  Input,
  Output,
  signal,
  SimpleChanges,
  OnChanges,
} from '@angular/core';
import { ButtonComponent } from '../button/button.component';

type SlideIndex = 0 | 1 | 2;

@Component({
  selector: 'app-open-finance-connect-modal',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    @if (isOpen) {
      <div
        class="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/60 p-4"
        (click)="onClose.emit()"
      >
        <div
          role="dialog"
          aria-modal="true"
          dir="rtl"
          class="relative w-full max-w-[390px] overflow-hidden rounded-[7px] bg-white shadow-[0px_0px_24px_0px_rgba(200,200,200,0.25)]"
          (click)="$event.stopPropagation()"
        >
          <div class="relative h-[48px] w-full shrink-0 overflow-hidden">
            <img
              src="assets/images/popspecialback.png"
              alt=""
              class="absolute inset-0 h-full w-full object-cover object-top"
              aria-hidden
            />
          </div>

          <div dir="ltr" class="relative overflow-hidden bg-[#f5f8fc]">
            <div
              class="flex w-full flex-row transition-transform duration-300 ease-out"
              dir="ltr"
              [style.width.%]="300"
              [style.transform]="'translateX(' + (-slide() * 100 / 3) + '%)'"
            >
              <div dir="rtl" class="flex w-1/3 shrink-0 flex-col gap-4 overflow-y-auto px-4 pb-4 pt-4">
                <div class="flex flex-col gap-1 text-center">
                  <h3 class="text-[24px] font-bold leading-7 text-[var(--color-primary)]">
                    אישור הלוואה מהיר
                  </h3>
                  <p class="text-[17px] font-light leading-[23px] text-[var(--color-primary)]">
                    Open Finance מבקשת להתחבר אל חשבונך
                  </p>
                </div>
                <div class="flex flex-col gap-4">
                  <div class="flex items-start gap-[9px]">
                    <div class="size-[42px] shrink-0">
                      <img src="assets/images/card.png" alt="" width="42" height="42" class="size-full object-contain" aria-hidden />
                    </div>
                    <div class="min-w-0 flex-1 text-right">
                      <p class="text-[15px] font-bold leading-5 tracking-[0.3px] text-[var(--color-primary)]">התחבר ללא מאמץ!</p>
                      <p class="text-[15px] font-light leading-5 tracking-[0.3px] text-[var(--color-primary)]">Open-Finance.ai</p>
                      <p class="text-[15px] font-light leading-5 tracking-[0.3px] text-[var(--color-primary)]">
                        מאפשרת לך לחבר את החשבונות הפיננסים שלך בדרך מאובטחת
                      </p>
                    </div>
                  </div>
                  <div class="flex items-start gap-[9px]">
                    <div class="size-[42px] shrink-0">
                      <img src="assets/images/eye.png" alt="" width="42" height="42" class="size-full object-contain" aria-hidden />
                    </div>
                    <div class="min-w-0 flex-1 text-right">
                      <p class="text-[15px] font-bold leading-5 tracking-[0.3px] text-[var(--color-primary)]">המידע שלך שייך רק לך!</p>
                      <p class="text-[15px] font-light leading-5 tracking-[0.3px] text-[var(--color-primary)]">Open-Finance.ai</p>
                      <p class="text-[15px] font-light leading-5 tracking-[0.3px] text-[var(--color-primary)]">
                        לא מוכרת מידע אישי, ותעשה במידע שימוש רק ברשותך
                      </p>
                    </div>
                  </div>
                </div>
                <p class="text-center text-[15px] font-light leading-5 tracking-[0.3px] text-[var(--color-primary)]">
                  בלחיצה על התחל אתם מסכימים
                  <button type="button" class="text-[#3369FF] underline hover:opacity-80" (click)="$event.stopPropagation()">
                    למדיניות הפרטיות ותנאי השימוש
                  </button>
                </p>
                <div class="flex justify-center">
                  <app-button variant="primary" (clicked)="goToSlide(1)" class="h-[46px] w-[256px] px-4 py-3 text-[17px]">
                    התחל
                  </app-button>
                </div>
                <div class="relative mx-auto mt-2 h-[150px] w-[150px]">
                  <img src="assets/images/bankimage.png" alt="" width="150" height="150" class="h-full w-auto object-contain" aria-hidden />
                </div>
              </div>

              <div dir="rtl" class="flex w-1/3 shrink-0 flex-col gap-4 overflow-y-auto px-6 pb-4 pt-4">
                <div class="flex flex-col gap-1 text-center">
                  <h3 class="text-[24px] font-bold leading-7 text-[var(--color-primary)]">לפני שממשיכים</h3>
                  <p class="text-[17px] font-light leading-[23px] text-[var(--color-primary)]">הסבר קצר</p>
                </div>
                <div class="flex flex-col gap-3 text-right">
                  <div>
                    <p class="text-[15px] font-bold text-[var(--color-primary)]">1. עוברים אתר</p>
                    <p class="text-[15px] font-light leading-5 text-[var(--color-primary)]">
                      במידה וכרגע אתה מחובר מהמחשב, תועבר בשלב הבא לאתר של ספק המידע שבחרת. במידה ואתה מהנייד
                      והאפליקציה מותקנת אצלך, תועבר לאפליקציה. אם לא, לאתר
                    </p>
                  </div>
                  <div>
                    <p class="text-[15px] font-bold text-[var(--color-primary)]">2. התחברות לחשבון</p>
                    <p class="text-[15px] font-light leading-5 text-[var(--color-primary)]">
                      אם אינך מצליח להתחבר לחשבונך, אנא נסה לצאת מהאפליקציה ולהכנס אליה עצמאית לפני שאתה מתקדם
                      משלב זה
                    </p>
                  </div>
                  <div>
                    <p class="text-[15px] font-bold text-[var(--color-primary)]">3. וודא הרשאות</p>
                    <p class="text-[15px] font-light leading-5 text-[var(--color-primary)]">
                      אם בסוף ההתחברות קיבלת שגיאה כללית בבנק שלא מאפשרת לך להמשיך, אנא וודא באפליקציה או דרך בנקאי
                      שקיימת לך הרשאה לביצוע פעולות בדיגיטל
                    </p>
                  </div>
                </div>
                <div class="flex justify-center">
                  <app-button variant="primary" (clicked)="goToSlide(2)">
                    הבנתי! בואו נמשיך
                  </app-button>
                </div>
                <div class="relative mx-auto mt-2 h-[150px] w-[150px]">
                  <img src="assets/images/holdcup.png" alt="" width="150" height="150" class="h-full w-auto object-contain" aria-hidden />
                </div>
              </div>

              <div dir="rtl" class="flex w-1/3 shrink-0 flex-col gap-4 overflow-y-auto px-6 pb-4 pt-4">
                <div class="relative mx-auto flex h-[150px] w-[150px] min-w-[150px] items-center justify-center overflow-visible">
                  <div class="absolute inset-0 flex items-center justify-center opacity-90">
                    <img src="assets/images/open-finance/Confetti.gif" alt="" width="150" height="150" class="object-contain" aria-hidden />
                  </div>
                  <div class="relative z-10">
                    <img src="assets/images/calc.png" alt="" width="60" height="60" class="object-contain" aria-hidden />
                  </div>
                </div>
                <div class="flex flex-col gap-2 text-center">
                  <h3 class="text-[24px] font-bold leading-7 text-[var(--color-primary)]">החשבון חובר בהצלחה</h3>
                </div>
                <div class="flex flex-col gap-2 text-center text-[15px] font-light leading-5 text-[var(--color-primary)]">
                  <p>החשבון חובר בהצלחה.</p>
                  <p>לחיבור חשבונות נוספים יש ללחוץ ״הוסף״</p>
                  <p class="pt-2">לסיום יש ללחוץ ״סיום״</p>
                </div>
                <div class="flex flex-col items-center gap-3">
                  <app-button variant="primary" (clicked)="handleFinish()">
                    סיום
                  </app-button>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            (click)="onClose.emit()"
            class="absolute end-4 top-4 z-10 flex size-8 shrink-0 items-center justify-center rounded hover:bg-white/80"
            aria-label="סגור"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M18 6L6 18M6 6l12 12" stroke="#020140" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
        </div>
      </div>
    }
  `,
})
export class OpenFinanceConnectModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Output() onClose = new EventEmitter<void>();
  @Output() onFinish = new EventEmitter<void>();

  slide = signal<SlideIndex>(0);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] && this.isOpen) this.slide.set(0);
  }

  goToSlide(index: SlideIndex): void {
    this.slide.set(index);
  }

  handleFinish(): void {
    this.onFinish.emit();
    this.onClose.emit();
  }
}
