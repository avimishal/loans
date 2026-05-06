import { Component, Input } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

export interface StopStateButton {
  label: string;
  onClick: () => void;
}

@Component({
  selector: 'app-stop-state-screen',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <div dir="rtl" class="flex flex-col items-center gap-12">
      <div class="flex max-w-[665px] flex-col items-center gap-8 text-center">
        <img
          src="assets/images/stop.png"
          alt=""
          width="225"
          height="347"
          class="object-contain"
          aria-hidden
        />
        <h2 class="text-[32px] font-bold leading-[1.3] text-black md:text-[40px] lg:text-[52px]">
          {{ title }}
        </h2>
        <p class="max-w-[600px] text-[18px] font-light leading-[1.3] text-black md:text-[24px]">
          {{ subtitle }}
        </p>
        @if (hasButtons) {
          <div class="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-[40px]">
            @if (primaryButton) {
              <app-button
                variant="primary"
                (clicked)="primaryButton.onClick()"
                class="min-w-[256px]"
              >
                {{ primaryButton.label }}
              </app-button>
            }
            @if (secondaryButton) {
              <app-button
                variant="secondary"
                (clicked)="secondaryButton.onClick()"
                class="min-w-[256px]"
              >
                {{ secondaryButton.label }}
              </app-button>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class StopStateScreenComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() primaryButton?: StopStateButton;
  @Input() secondaryButton?: StopStateButton;

  get hasButtons(): boolean {
    return !!(this.primaryButton || this.secondaryButton);
  }
}
