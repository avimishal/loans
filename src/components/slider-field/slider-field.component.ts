import { Component, Input, Output, EventEmitter, signal, viewChild, ElementRef } from '@angular/core';
import { SliderComponent } from '../slider/slider.component';

export type SliderFieldVariant = 'currency' | 'months';

@Component({
  selector: 'app-slider-field',
  standalone: true,
  imports: [SliderComponent],
  template: `
    <div class="flex w-full flex-col items-center gap-2" [class]="className">
      <label
        [for]="fieldId"
        [class]="'text-[18px] text-[var(--color-primary-light)] ' + (variant === 'currency' || variant === 'months' ? 'font-bold' : 'font-normal')"
      >
        {{ label }}
      </label>
      <div
        dir="rtl"
        (click)="focusInput()"
        class="flex h-[55px] min-w-[14ch] cursor-text items-center justify-center gap-2 border-b border-dashed border-black px-4"
        [style.width]="inputWidthCh + 'ch'"
      >
        <input
          [id]="fieldId"
          #inputEl
          type="text"
          inputmode="numeric"
          [value]="displayValue"
          (input)="onInputChange($event)"
          (focus)="onFocus()"
          (blur)="onBlur()"
          [attr.aria-label]="label"
          class="min-w-[4ch] flex-1 border-none bg-transparent text-center text-[28px] font-bold text-[#232873] outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <span class="shrink-0 text-[28px] font-bold text-[#232873]">
          {{ config.suffix }}
        </span>
      </div>
      <div class="mt-[30px] w-full">
        <app-slider
          [value]="value"
          [min]="min"
          [max]="max"
          (valueChange)="valueChange.emit($event)"
          [formatValue]="config.formatSlider"
          [attr.aria-label]="label"
        ></app-slider>
      </div>
      @if (hint) {
        <p class="text-[18px] font-normal text-[var(--color-primary)]">{{ hint }}</p>
      }
    </div>
  `,
})
export class SliderFieldComponent {
  @Input() label = '';
  @Input() value = 0;
  @Input() min = 0;
  @Input() max = 100;
  @Input() variant: SliderFieldVariant = 'currency';
  @Input() hint?: string;
  @Input() className = '';
  @Output() valueChange = new EventEmitter<number>();

  fieldId = `slider-field-${Math.random().toString(36).slice(2, 9)}`;
  editing = signal(false);
  inputValue = signal('');
  inputRef = viewChild<ElementRef<HTMLInputElement>>('inputEl');

  private currencyConfig = {
    formatDisplay: (v: number) => new Intl.NumberFormat('he-IL').format(v),
    formatSlider: (v: number) => new Intl.NumberFormat('he-IL').format(v) + ' ₪',
    suffix: '₪',
    minInputWidthCh: 28,
    inputChPadding: 8,
  };
  private monthsConfig = {
    formatDisplay: (v: number) => String(v),
    formatSlider: (v: number) => String(v),
    suffix: 'חודשים',
    inputChPadding: 8,
  };

  get config() {
    return this.variant === 'currency' ? this.currencyConfig : this.monthsConfig;
  }
  get displayValue(): string {
    return this.editing() ? this.inputValue() : this.config.formatDisplay(this.value ?? this.min);
  }
  get inputWidthCh(): number {
    const displayVal = this.editing() ? this.inputValue() : this.config.formatDisplay(this.value ?? this.min);
    if (this.variant === 'currency') {
      return Math.max(this.currencyConfig.minInputWidthCh, displayVal.length + this.currencyConfig.inputChPadding);
    }
    return Math.max(14, displayVal.length + this.monthsConfig.inputChPadding);
  }

  focusInput(): void {
    this.inputRef()?.nativeElement?.focus();
  }
  onFocus(): void {
    this.editing.set(true);
    this.inputValue.set(String(this.value));
  }
  onBlur(): void {
    this.editing.set(false);
    const raw = this.inputValue().replace(/\D/g, '');
    const num = raw === '' ? this.min : parseInt(raw, 10);
    const clamped = Math.min(this.max, Math.max(this.min, isNaN(num) ? this.min : num));
    this.valueChange.emit(clamped);
    this.inputValue.set('');
  }
  onInputChange(e: Event): void {
    const raw = (e.target as HTMLInputElement).value.replace(/\D/g, '');
    this.inputValue.set(raw);
    const num = raw === '' ? this.min : parseInt(raw, 10);
    if (!isNaN(num)) {
      this.valueChange.emit(Math.min(this.max, num));
    }
  }
}
