import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-slider',
  standalone: true,
  template: `
    <div class="flex w-full flex-col gap-2" [class]="className">
      <div class="flex justify-between text-[16px] font-bold text-[#41464c]">
        <span>{{ formatValue(min) }}</span>
        <span>{{ formatValue(max) }}</span>
      </div>
      <div class="relative h-[11px] w-full">
        <div class="absolute inset-0 rounded-full bg-[#f0f0f0]"></div>
        <div
          class="absolute right-0 top-0 h-full rounded-full bg-[var(--color-accent-blue)]"
          [style.width.%]="percentage"
        ></div>
        <input
          type="range"
          [min]="min"
          [max]="max"
          [value]="value"
          (input)="valueChange.emit(+$any($event.target).value)"
          [attr.aria-label]="ariaLabel"
          [attr.aria-valuemin]="min"
          [attr.aria-valuemax]="max"
          [attr.aria-valuenow]="value"
          [attr.aria-valuetext]="ariaLabel ? formatValue(value) : null"
          class="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-10 [&::-webkit-slider-thumb]:size-[18px] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[var(--color-accent-blue)] [&::-webkit-slider-thumb]:shadow-md"
        />
      </div>
    </div>
  `,
})
export class SliderComponent {
  @Input() value = 0;
  @Input() min = 0;
  @Input() max = 100;
  @Input() formatValue: (v: number) => string = (v) => String(v);
  @Input() className = '';
  @Input() ariaLabel?: string;
  @Output() valueChange = new EventEmitter<number>();

  get percentage(): number {
    return this.max > this.min ? ((this.value - this.min) / (this.max - this.min)) * 100 : 0;
  }
}
