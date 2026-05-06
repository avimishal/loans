import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PopupComponent } from '../popup/popup.component';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-system-error-modal',
  standalone: true,
  imports: [PopupComponent, ButtonComponent],
  template: `
    <app-popup
      [isOpen]="isOpen"
      [maxWidth]="'640px'"
      [closeOnBackdropClick]="true"
      (onClose)="onClose.emit()"
    >
      <div class="flex flex-col items-center gap-8 px-0 pb-0">
        <div class="flex w-full flex-col items-center gap-8 px-8 pb-6">
          <div class="flex flex-col items-center gap-4">
            <img
              src="assets/images/Idea Icon.svg"
              alt=""
              width="42"
              height="42"
              class="shrink-0"
              aria-hidden
            />
            <div class="flex flex-col items-center gap-4 text-center">
              <h3 class="whitespace-nowrap text-[24px] font-bold leading-normal text-[#020140] md:text-[40px]">
                תקלת מערכת
              </h3>
              <p class="text-[18px] font-normal leading-normal text-[#020140] md:whitespace-nowrap md:text-[24px]">
                אנחנו מתנצלים, אנחנו חווים תקלה
              </p>
              <p class="text-[18px] font-light leading-normal text-[#020140] md:whitespace-nowrap">
                אנא נסה שוב מאוחר יותר
              </p>
            </div>
          </div>
          <app-button
            variant="primary"
            (clicked)="handleContinue()"
            class="min-w-[120px]"
          >
            המשך
          </app-button>
        </div>
      </div>
    </app-popup>
  `,
})
export class SystemErrorModalComponent {
  @Input() isOpen = false;
  @Output() onClose = new EventEmitter<void>();
  @Output() onContinue = new EventEmitter<void>();

  handleContinue(): void {
    this.onContinue.emit();
    this.onClose.emit();
  }
}
