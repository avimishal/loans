import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PopupComponent } from '../popup/popup.component';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-exit-process-warning-modal',
  standalone: true,
  imports: [PopupComponent, ButtonComponent],
  template: `
    <app-popup
      [isOpen]="isOpen"
      (onClose)="onClose.emit()"
      maxWidth="640px"
      [closeOnBackdropClick]="true"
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
            <div class="flex flex-col items-center gap-2 text-center">
              <h3 class="whitespace-nowrap text-[24px] font-bold leading-normal text-[#020140] md:text-[40px]">
                כל מה שעשית יישמר לחודש
              </h3>
              <p class="text-center text-[18px] font-light leading-normal text-[#020140] md:whitespace-nowrap md:text-[20px]">
                התהליך שלך יישמר למשך 30 יום, אפשר לחזור אליו דרך &quot;תהליכים שלא סיימתי&quot;
              </p>
            </div>
          </div>
          <app-button variant="primary" (clicked)="handleConfirm()" className="min-w-[256px]">
            הבנתי, תודה
          </app-button>
        </div>
      </div>
    </app-popup>
  `,
})
export class ExitProcessWarningModalComponent {
  @Input() isOpen = false;
  @Output() onClose = new EventEmitter<void>();
  @Output() onConfirm = new EventEmitter<void>();

  handleConfirm(): void {
    this.onConfirm.emit();
    this.onClose.emit();
  }
}
