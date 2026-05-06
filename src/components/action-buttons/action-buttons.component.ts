import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-action-buttons',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col items-center">
      @if (validationNote) {
        <p class="mb-5 text-center text-[14px] font-normal text-[#AF0404]" dir="rtl">
          {{ validationNote }}
        </p>
      }
      <div class="flex flex-wrap items-center justify-center gap-4">
        @if (secondaryLabel && onSecondaryClick) {
          <button
            type="button"
            (click)="onSecondaryClick.emit()"
            class="flex items-center justify-center gap-[10px] rounded-[4px] border border-[var(--color-primary)] bg-[var(--color-white)] px-[24px] py-[14px] text-[18px] font-normal text-[var(--color-primary)] opacity-80 transition-all hover:opacity-90"
          >
            {{ secondaryLabel }}
          </button>
        }
        <button
          type="button"
          (click)="onPrimaryClick.emit()"
          class="flex min-w-[200px] items-center justify-center gap-[10px] rounded-[4px] bg-[var(--color-accent-green)] px-[24px] py-[14px] text-[18px] font-bold text-[var(--color-primary)] transition-all hover:opacity-90"
          [style.min-width]="primaryMinWidth"
        >
          {{ primaryLabel }}
        </button>
      </div>
    </div>
  `,
})
export class ActionButtonsComponent {
  @Input() primaryLabel = '';
  @Input() secondaryLabel?: string;
  @Input() primaryMinWidth = '200px';
  @Input() validationNote?: string;
  @Output() onPrimaryClick = new EventEmitter<void>();
  @Output() onSecondaryClick = new EventEmitter<void>();
}
