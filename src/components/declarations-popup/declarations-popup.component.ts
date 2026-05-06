import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { CheckboxComponent } from '../checkbox/checkbox.component';

export type DeclarationPopupType = 'privacy' | 'full';

@Component({
  selector: 'app-declarations-popup',
  standalone: true,
  imports: [ButtonComponent, CheckboxComponent],
  template: `
    @if (isOpen) {
      <div
        class="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/60 p-8"
        dir="rtl"
        (click)="onBackdropClick($event)"
      >
        <div
          class="flex max-h-[90vh] w-full max-w-[700px] flex-col rounded-[4px] bg-white p-6 shadow-[0px_4px_40px_0px_rgba(60,101,227,0.08)]"
          (click)="$event.stopPropagation()"
        >
          <div class="flex w-full justify-end mb-4">
            <button (click)="onClose.emit()" class="flex size-[24px] items-center justify-center hover:opacity-80" aria-label="סגור">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
          <div class="flex flex-1 flex-col gap-6 overflow-hidden">
            <div class="flex flex-col items-center gap-4">
              <div class="size-[42px]">
                <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
                  <path [attr.d]="isPrivacy ? 'M21 2C17 2 13 4 10 7C7 10 5 14 5 18V24C5 26 6 28 8 29V31C8 33 10 35 12 35H30C32 35 34 33 34 31V29C36 28 37 26 37 24V18C37 14 35 10 32 7C29 4 25 2 21 2ZM21 6C24 6 27 7 29 9C31 11 33 14 33 18V24C33 24 32 25 31 25H11C10 25 9 24 9 24V18C9 14 11 11 13 9C15 7 18 6 21 6ZM21 12C19 12 17 14 17 16V20C17 22 18 23 20 23V29H22V23C24 23 25 22 25 20V16C25 14 23 12 21 12Z' : 'M8 4C6 4 4 6 4 8V34C4 36 6 38 8 38H34C36 38 38 36 38 34V8C38 6 36 4 34 4H8ZM8 8H34V34H8V8ZM12 12V16H30V12H12ZM12 20V24H30V20H12ZM12 28V32H22V28H12Z'" fill="var(--color-primary)" />
                </svg>
              </div>
              <div class="flex w-full flex-col items-center text-center">
                <h2 class="text-[40px] font-bold text-[var(--color-primary)]">
                  {{ isPrivacy ? 'מדיניות פרטיות' : 'הצהרות מלאות' }}
                </h2>
                <p class="text-[24px] font-normal text-[var(--color-primary)]">
                  {{ isPrivacy ? 'כיצד אנו מגנים על המידע שלך' : 'הצהרות, אחריות משפטית וייעוץ פיננסי' }}
                </p>
              </div>
            </div>
            <div class="max-h-[248px] overflow-y-auto overflow-x-hidden px-1">
              @if (isPrivacy) {
                <div class="text-right text-[20px] leading-normal font-light text-[var(--color-primary)]" dir="rtl">
                  <p class="mb-3">ידוע לי כי המידע שמסרתי ו/או אמסור (ביחד: "המידע") יישמר במאגרי המידע של קבוצת מגדל... <a href="https://www.migdal.co.il/support/privacy-and-data-security" target="_blank" rel="noopener noreferrer" class="text-[#3369ff] underline">למידע נוסף</a></p>
                  <p class="mb-3">אני מאשר כי המידע נמסר מרצוני ובהסכמתי.</p>
                  <p class="mb-3">ידוע לי כי אני רשאי לעיין במידע - למוקד 03-9201010 או mokedge&#64;migdal.co.il</p>
                </div>
              } @else {
                <ol class="list-decimal space-y-3 text-right text-[20px] leading-normal font-light text-[var(--color-primary)] ms-[30px]" dir="rtl" start="1">
                  @for (item of fullDeclarationsItems; track $index) {
                    <li class="ps-2">{{ item }}</li>
                  }
                </ol>
              }
            </div>
            <div class="flex items-start gap-4">
              <p class="flex-1 text-right text-[18px] font-light text-[var(--color-primary)]">
                {{ isPrivacy ? 'ידוע לי כי המידע שמסרתי יישמר במאגרי המידע של קבוצת מגדל בהתאם למדיניות הפרטיות' : 'קראתי ואישרתי את ההצהרות המלאות' }}
              </p>
              <app-checkbox [checked]="isChecked()" (checkedChange)="isChecked.set($event)" [size]="20"></app-checkbox>
            </div>
            <div class="flex gap-4 items-center justify-center flex-wrap">
              <app-button variant="primary" (clicked)="handleApprove()" [disabled]="!isChecked()" className="flex-1 min-w-[256px]">
                {{ isPrivacy ? 'אישור ההצהרות' : 'הבא' }}
              </app-button>
              @if (isPrivacy && showBackButton) {
                <app-button variant="secondary" (clicked)="onBack.emit()" className="flex-1 min-w-[120px]">הקודם</app-button>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class DeclarationsPopupComponent {
  @Input() type: DeclarationPopupType = 'privacy';
  @Input() isOpen = false;
  @Input() showBackButton = false;
  @Output() onClose = new EventEmitter<void>();
  @Output() onApprove = new EventEmitter<void>();
  @Output() onBack = new EventEmitter<void>();

  isChecked = signal(false);

  readonly fullDeclarationsItems = [
    'אני מצהיר כי הובאו לידיעתי כל הסייגים וההגבלות החלים על החשבון הנדון במסגרת בקשתי זו.',
    'במקרה שהסכום ששולם במסגרת בקשה זו יעלה על הסכומים המגיעים לעמית...',
    'ידוע לי כי על מנת להגן על זכויות העמית, החברה המנהלת תהא רשאית לעכב...',
  ];

  get isPrivacy(): boolean {
    return this.type === 'privacy';
  }

  handleApprove(): void {
    if (this.isChecked()) this.onApprove.emit();
  }

  onBackdropClick(e: Event): void {
    if (e.target === e.currentTarget) this.onClose.emit();
  }
}
