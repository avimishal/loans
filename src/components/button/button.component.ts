import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      type="{{ type }}"
      [class]="buttonClasses"
      (click)="clicked.emit()"
      [disabled]="disabled"
    >
      <ng-content></ng-content>
    </button>
  `,
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'link' = 'primary';
  @Input() disabled = false;
  @Input() type: 'button' | 'submit' = 'button';
  @Input() className = '';
  @Output() clicked = new EventEmitter<void>();

  get buttonClasses(): string {
    const base = 'flex items-center justify-center gap-[10px] rounded-[4px] px-[24px] py-[14px] text-[18px] transition-all hover:opacity-90 w-full md:w-auto h-[40px] disabled:cursor-not-allowed disabled:opacity-50';
    const variants: Record<string, string> = {
      primary: 'bg-[var(--color-accent-green)] text-[var(--color-primary)] font-bold',
      secondary: 'bg-[var(--color-white)] text-[var(--color-primary)] border border-[var(--color-primary)] opacity-80',
      link: 'h-auto min-h-0 w-auto bg-transparent px-0 py-0 text-[16px] font-normal text-[#3c65e3] opacity-100 hover:underline',
    };
    return `${base} ${variants[this.variant]} ${this.className}`.trim();
  }
}
