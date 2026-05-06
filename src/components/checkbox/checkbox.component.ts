import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  template: `
    <button
      type="button"
      role="checkbox"
      [attr.aria-checked]="checked"
      [attr.aria-label]="ariaLabel"
      [attr.aria-labelledby]="ariaLabelledby"
      [disabled]="disabled"
      (click)="!disabled && checkedChange.emit(!checked)"
      [class]="buttonClasses"
      [style.width.px]="size"
      [style.height.px]="size"
    >
      <svg
        [attr.width]="size * 0.4"
        [attr.height]="size * 0.32"
        viewBox="0 0 8 6"
        fill="none"
        [class]="checked ? 'scale-100 opacity-100' : 'scale-[0.4] opacity-0'"
        [style.transition-timing-function]="checked ? 'cubic-bezier(0.34, 1.2, 0.64, 1)' : 'ease-in'"
      >
        <path
          d="M1 3L3 5L7 1"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  `,
})
export class CheckboxComponent {
  @Input() checked = false;
  @Input() size = 20;
  @Input() className = '';
  @Input() disabled = false;
  @Input() ariaLabel?: string;
  @Input() ariaLabelledby?: string;
  @Output() checkedChange = new EventEmitter<boolean>();

  get buttonClasses(): string {
    const base = 'flex shrink-0 items-center justify-center rounded-[3.2px] border-[0.8px] border-solid transition-[border-color,background-color,transform] duration-200 ease-out active:scale-95 focus:outline-none focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50';
    const state = this.checked
      ? 'border-[var(--color-primary)] bg-[var(--color-primary)]'
      : 'border-[#666] bg-white';
    return `${base} ${state} ${this.className}`.trim();
  }
}
