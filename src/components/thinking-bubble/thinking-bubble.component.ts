import { Component } from '@angular/core';

@Component({
  selector: 'app-thinking-bubble',
  standalone: true,
  template: `
    <div class="flex w-full justify-start">
      <div
        class="flex w-fit items-center gap-[6px] rounded-tr-[0px] rounded-br-[27px] rounded-bl-[27px] rounded-tl-[27px] bg-[#EAF1FA] px-[24px] py-[16px]"
        dir="rtl"
      >
        <span class="animate-thinking-dot size-2 rounded-full bg-[var(--color-primary)]/60"></span>
        <span class="animate-thinking-dot size-2 rounded-full bg-[var(--color-primary)]/60" style="animation-delay: 0.2s"></span>
        <span class="animate-thinking-dot size-2 rounded-full bg-[var(--color-primary)]/60" style="animation-delay: 0.4s"></span>
      </div>
    </div>
  `,
})
export class ThinkingBubbleComponent {}
