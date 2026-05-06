import { Component, Input } from '@angular/core';

export type SummaryValueCardVariant = 'monthly' | 'total';

@Component({
  selector: 'app-summary-value-card',
  standalone: true,
  template: `
    <div
      [class]="'relative flex h-[102px] shrink-0 flex-col items-center justify-center overflow-visible rounded-[8px] border border-[#d4e5f5] bg-[#e3eef8] px-5 py-6 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.12)] md:px-8 md:py-6 ' + className"
      dir="rtl"
    >
      <div class="flex h-[54px] flex-col items-center justify-center gap-2 ps-5">
        <p class="flex h-[32px] items-center justify-center text-center text-[24px] font-normal leading-normal text-[#3c65e3]">{{ label }}</p>
        <div class="flex h-[14px] items-center justify-center gap-0.5">
          <span class="text-[15px] font-bold text-[var(--color-primary)]">₪</span>
          <span class="text-[24px] font-bold leading-normal text-[var(--color-primary)]">{{ formattedValue }}</span>
        </div>
      </div>
      <img
        [src]="variantImage"
        alt=""
        [width]="imageSize.width"
        [height]="imageSize.height"
        class="absolute -right-4 top-[44px] object-contain"
        aria-hidden
      />
    </div>
  `,
})
export class SummaryValueCardComponent {
  @Input() label = '';
  @Input() value = 0;
  @Input() variant: SummaryValueCardVariant = 'monthly';
  @Input() className = '';

  private readonly VARIANT_IMAGE: Record<SummaryValueCardVariant, string> = {
    monthly: 'assets/images/Pilesofmoney.svg',
    total: 'assets/images/Money Growth.svg',
  };
  private readonly VARIANT_IMAGE_SIZE: Record<SummaryValueCardVariant, { width: number; height: number }> = {
    monthly: { width: 40, height: 68 },
    total: { width: 76, height: 67 },
  };

  get variantImage(): string {
    return this.VARIANT_IMAGE[this.variant];
  }
  get imageSize(): { width: number; height: number } {
    return this.VARIANT_IMAGE_SIZE[this.variant];
  }
  get formattedValue(): string {
    return new Intl.NumberFormat('he-IL').format(this.value);
  }
}
