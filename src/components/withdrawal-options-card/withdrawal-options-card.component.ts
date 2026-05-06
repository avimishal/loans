import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

export interface WithdrawalOption {
  id: string;
  text: string;
}

@Component({
  selector: 'app-withdrawal-options-card',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <div class="w-full flex justify-start">
      <div class="w-fit max-w-[500px] md:max-w-[500px] max-w-[315px] rounded-tr-[0px] rounded-tl-[27px] rounded-br-[27px] rounded-bl-[27px] px-[24px] py-[16px] bg-[#EAF1FA]">
        <div class="flex flex-col gap-[8px] items-end">
          <p class="w-full text-right text-[18px] md:text-[18px] text-[16px] leading-normal text-[#262565] mb-[8px]">
            אנא בחר אחת מהאפשרויות הבאות:
          </p>
          <div class="flex flex-col gap-[12px] w-full">
            @for (option of options; track option.id) {
              <label class="flex items-start justify-between gap-[8px] cursor-pointer">
                <div class="relative w-[20px] h-[20px] shrink-0 mt-[2px]">
                  <input
                    type="radio"
                    name="withdrawal-option"
                    [value]="option.id"
                    [checked]="selectedOption() === option.id"
                    (change)="selectedOption.set(option.id)"
                    class="sr-only"
                  />
                  <div
                    [class]="'w-full h-full rounded-full border-2 flex items-center justify-center transition-colors ' + (selectedOption() === option.id ? 'border-[#3c65e3]' : 'border-[#020140]')"
                  >
                    @if (selectedOption() === option.id) {
                      <div class="w-[10px] h-[10px] rounded-full bg-[#3c65e3]"></div>
                    }
                  </div>
                </div>
                <span class="text-[18px] md:text-[18px] text-[16px] leading-normal text-[#262565] text-right flex-1">
                  {{ option.text }}
                </span>
              </label>
            }
          </div>
          <app-button
            variant="primary"
            (clicked)="handleConfirm()"
            [disabled]="!selectedOption()"
            className="mt-[8px] w-full"
          >
            אישור
          </app-button>
        </div>
      </div>
    </div>
  `,
})
export class WithdrawalOptionsCardComponent {
  @Input() options: WithdrawalOption[] = [];
  @Output() onConfirm = new EventEmitter<string>();

  selectedOption = signal<string | null>(null);

  handleConfirm(): void {
    const id = this.selectedOption();
    if (id) this.onConfirm.emit(id);
  }
}
