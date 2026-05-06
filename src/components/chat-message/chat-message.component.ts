import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-chat-message',
  standalone: true,
  template: `
    <div [class]="'w-full flex ' + (isUser ? 'justify-end' : 'justify-start')">
      <div
        [class]="[
          'flex w-fit max-w-[500px] md:max-w-[500px] max-w-[315px] items-center gap-[10px]',
          'px-[24px] py-[16px]',
          'text-[18px] md:text-[18px] text-[16px]',
          'leading-normal whitespace-pre-wrap text-right',
          isUser ? 'rounded-tl-[0px] rounded-br-[27px] rounded-bl-[27px] rounded-tr-[27px] bg-[#3A0A6A] text-white' : 'rounded-tr-[0px] rounded-br-[27px] rounded-bl-[27px] rounded-tl-[27px] bg-[#EAF1FA] text-[var(--color-primary)]'
        ].join(' ')"
        dir="rtl"
      >
        <p class="flex-1 whitespace-pre-wrap">{{ message }}</p>
        @if (isUser && (showEdit !== false)) {
          <button
            type="button"
            (click)="onEdit.emit()"
            class="relative size-[24px] shrink-0 hover:opacity-80"
            aria-label="עריכה"
          >
            <img src="assets/images/stylus.svg" alt="" width="24" height="24" class="size-full" />
          </button>
        }
      </div>
    </div>
  `,
})
export class ChatMessageComponent {
  @Input() message = '';
  @Input() type: 'system' | 'user' = 'system';
  @Input() showEdit?: boolean;
  @Output() onEdit = new EventEmitter<void>();

  get isUser(): boolean {
    return this.type === 'user';
  }
}
