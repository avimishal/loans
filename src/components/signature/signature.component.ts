import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-signature',
  standalone: true,
  template: `
    <div dir="rtl" class="flex w-full min-w-0 max-w-[352px] flex-col gap-2" [class]="className">
      <div class="flex w-full items-center justify-between">
        <h3 class="text-[17px] font-normal text-[var(--color-primary)]">חתימה דיגיטלית</h3>
        @if (hasSignature) {
          <button
            type="button"
            (click)="valueChange.emit('')"
            aria-label="מחיקת חתימה"
            class="flex items-center gap-2 rounded-[5px] border border-[#E1E9F3] bg-white px-2 py-2.5 text-[14px] font-normal text-[var(--color-primary)] transition-colors hover:bg-[#f4f8fc]"
          >
            מחיקת חתימה
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-6 shrink-0" aria-hidden>
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
          </button>
        } @else {
          <div></div>
        }
      </div>

      <div
        class="flex w-full flex-col overflow-hidden rounded-[8px]"
        [class]="error ? 'border-2 border-[#ee6a5f]' : 'border border-[#E1E9F3]'"
      >
        <div class="flex min-h-[120px] items-center justify-center bg-white px-4">
          <input
            type="text"
            [value]="value"
            (input)="valueChange.emit($any($event.target).value)"
            [placeholder]="placeholder"
            aria-label="חתימה דיגיטלית"
            dir="rtl"
            class="w-full bg-transparent text-center text-[18px] text-[var(--color-primary)] outline-none placeholder:text-[#5E5D9A]"
          />
        </div>

        <div class="flex items-center justify-center gap-4 bg-[#e8f4ff] px-2 py-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" class="shrink-0 text-[var(--color-primary)]" aria-hidden>
            <path
              d="M12 4l-8 8h5v8h6v-8h5l-8-8z"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <p class="text-[16px] font-light text-[var(--color-primary)]">יש לחתום כאן</p>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" class="shrink-0 text-[var(--color-primary)]" aria-hidden>
            <path
              d="M12 4l-8 8h5v8h6v-8h5l-8-8z"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>

      @if (error) {
        <p role="alert" class="mt-2 text-[14px] font-normal text-[#af0404]" dir="rtl">
          {{ error }}
        </p>
      }
    </div>
  `,
})
export class SignatureComponent {
  @Input() value = '';
  @Input() placeholder = 'יש לחתום כאן';
  @Input() error?: string;
  @Input() className = '';
  @Output() valueChange = new EventEmitter<string>();

  get hasSignature(): boolean {
    return this.value.trim().length > 0;
  }
}
