import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-popup',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (isOpen || isExiting) {
      <div
        class="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/60 p-4 [animation-duration:220ms]"
        [class]="isExiting ? 'animate-[popup-backdrop-out_220ms_ease-in_forwards]' : 'animate-[popup-backdrop-in_220ms_ease-out_forwards]'"
        (click)="onBackdropClick($event)"
      >
        <div
          role="dialog"
          aria-modal="true"
          dir="rtl"
          [style.max-width]="maxWidth"
          class="flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[16px] bg-white shadow-[0px_0px_24px_0px_rgba(200,200,200,0.5)] [animation-duration:260ms]"
          [class]="isExiting ? 'animate-[popup-content-out_260ms_ease-in_forwards]' : 'animate-[popup-content-in_260ms_ease-out_forwards]'"
          (click)="$event.stopPropagation()"
          (animationend)="onContentAnimationEnd($event)"
        >
          <div class="flex items-center justify-end px-6 py-4">
            <button
              type="button"
              (click)="handleClose()"
              class="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-[#f4f8fc]"
              aria-label="סגירה"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M18 6L6 18M6 6l12 12" stroke="#020140" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>
          <div class="flex-1 overflow-y-auto px-6 pb-6">
            <ng-content></ng-content>
          </div>
        </div>
      </div>
    }
  `,
})
export class PopupComponent {
  @Input() isOpen = false;
  @Input() maxWidth = '780px';
  @Input() closeOnBackdropClick = true;
  @Output() onClose = new EventEmitter<void>();

  isExiting = false;

  handleClose(): void {
    this.isExiting = true;
  }

  onContentAnimationEnd(e: AnimationEvent): void {
    if (e.animationName && e.animationName.includes('popup-content-out')) {
      this.isExiting = false;
      this.onClose.emit();
    }
  }

  onBackdropClick(e: Event): void {
    if (e.target === e.currentTarget && this.closeOnBackdropClick) {
      this.handleClose();
    }
  }
}
