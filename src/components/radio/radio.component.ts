import { Component, Input, Output, EventEmitter } from '@angular/core';
import { InfoTooltipComponent } from '../info-tooltip/info-tooltip.component';

@Component({
  selector: 'app-radio',
  standalone: true,
  imports: [InfoTooltipComponent],
  template: `
    <label [class]="labelClasses">
      <input
        type="radio"
        [name]="name"
        [value]="value"
        [checked]="checked"
        (change)="change.emit()"
        [disabled]="disabled"
        class="peer sr-only"
      />
      <span
        class="flex size-4 shrink-0 items-center justify-center rounded-full border-[1.5px] border-solid transition-[border-color,background-color] duration-200 ease-out"
        [style.border-color]="checked ? 'var(--color-primary)' : '#666'"
        [style.background-color]="checked ? 'var(--color-primary)' : 'transparent'"
      >
        <span
          class="rounded-full bg-white transition-[opacity,transform] duration-200"
          [class]="checked ? 'scale-100 opacity-100' : 'scale-0 opacity-0'"
          [style.width.px]="6"
          [style.height.px]="6"
          [style.transition-timing-function]="checked ? 'cubic-bezier(0.34, 1.2, 0.64, 1)' : 'ease-in'"
        ></span>
      </span>
      <span [class]="'text-right text-[16px] text-[var(--color-primary)] ' + (isMinimal ? 'whitespace-nowrap shrink-0' : 'flex-1')">
        {{ label }}
      </span>
      @if (tooltip) {
        <span (click)="$event.stopPropagation()" class="shrink-0">
          <app-info-tooltip [title]="tooltip.title" [body]="tooltip.body"></app-info-tooltip>
        </span>
      }
    </label>
  `,
})
export class RadioComponent {
  @Input() value = '';
  @Input() label = '';
  @Input() name = '';
  @Input() checked = false;
  @Input() disabled = false;
  @Input() variant: 'card' | 'minimal' = 'card';
  @Input() className = '';
  @Input() tooltip?: { title: string; body: string };
  @Output() change = new EventEmitter<void>();

  get isMinimal(): boolean {
    return this.variant === 'minimal';
  }
  get labelClasses(): string {
    const base = 'flex cursor-pointer items-center gap-2';
    const variant = this.isMinimal
      ? 'shrink-0 gap-2'
      : `flex-1 rounded-[8px] px-4 py-3 min-w-[80px] transition-[border-color,border-width,box-shadow] duration-200 ease-out active:scale-[0.99] ${
          this.checked
            ? 'border-2 border-[var(--color-primary)] shadow-[0px_0px_11px_0px_rgba(0,0,0,0.15)]'
            : 'border border-[#E1E9F3] bg-white shadow-[0px_0px_11px_0px_rgba(0,0,0,0.08)]'
        }`;
    const disabled = this.disabled ? 'cursor-not-allowed opacity-50' : '';
    return `${base} ${variant} ${disabled} ${this.className}`.trim();
  }
}
