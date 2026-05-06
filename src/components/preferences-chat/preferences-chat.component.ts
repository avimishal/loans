import {
  Component,
  EventEmitter,
  Input,
  Output,
  viewChild,
  ElementRef,
  effect,
  computed,
  signal,
  SimpleChanges,
  OnChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatMessageComponent } from '../chat-message/chat-message.component';
import { ThinkingBubbleComponent } from '../thinking-bubble/thinking-bubble.component';

export interface ChatItem {
  type: 'system' | 'user';
  text: string;
}

export interface ChatOption {
  value: string;
  label: string;
  goToSelf?: boolean;
}

@Component({
  selector: 'app-preferences-chat',
  standalone: true,
  imports: [CommonModule, ChatMessageComponent, ThinkingBubbleComponent],
  template: `
    <div dir="rtl" class="flex flex-col gap-6">
      <div
        #scrollRef
        class="flex flex-col gap-4 overflow-y-auto overflow-x-hidden scroll-smooth"
        [style.min-height]="chatHeight"
        [style.max-height]="chatHeight"
      >
        @for (m of displayMessages(); track $index) {
          <div class="animate-chat-bubble-in">
            <app-chat-message
              [message]="m.text"
              [type]="m.type"
              [showEdit]="m.type === 'user' && enableUserMessageEdit"
              (onEdit)="handleEdit($index, m.type)"
            />
          </div>
        }
        @if (isCalculating) {
          <div class="animate-chat-bubble-in">
            <app-thinking-bubble />
          </div>
        }
        <div #bottomSentinel class="h-px shrink-0" aria-hidden></div>
      </div>

      @if (!isCalculating && (options ?? []).length > 0) {
        <div class="flex flex-wrap justify-center gap-4">
          @for (opt of (options ?? []); track opt.value) {
            <button
              type="button"
              (click)="onOptionSelect.emit(opt)"
              class="flex cursor-pointer items-center gap-3 rounded-[8px] border border-[#E1E9F3] bg-white px-4 py-3 shadow-[0px_0px_11px_0px_rgba(0,0,0,0.08)] transition-colors hover:border-[var(--color-primary)]/30 hover:bg-[#f4f8fc]"
            >
              <span class="text-right text-[16px] font-normal text-[var(--color-primary)]">
                {{ opt.label }}
              </span>
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class PreferencesChatComponent implements OnChanges {
  @Input() messages: ChatItem[] = [];
  @Input() currentQuestion?: string;
  @Input() selectedOption?: string | null;
  @Input() options: ChatOption[] = [];
  @Input() isCalculating = false;
  @Input() chatHeight = '400px';
  @Input() enableUserMessageEdit = false;
  @Output() onOptionSelect = new EventEmitter<ChatOption>();
  @Output() onUserMessageEdit = new EventEmitter<number>();

  messagesInput = signal<ChatItem[]>([]);
  currentQuestionInput = signal<string | undefined>(undefined);

  displayMessages = computed(() => {
    const list = [...this.messagesInput()];
    const q = this.currentQuestionInput();
    if (q) list.push({ type: 'system', text: q });
    return list;
  });

  private bottomSentinel = viewChild<ElementRef<HTMLDivElement>>('bottomSentinel');

  constructor() {
    effect(() => {
      this.messagesInput();
      this.currentQuestionInput();
      this.scrollToBottom();
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['messages']) this.messagesInput.set(this.messages);
    if (changes['currentQuestion']) this.currentQuestionInput.set(this.currentQuestion);
  }

  handleEdit(messageIndex: number, type: 'system' | 'user'): void {
    if (type === 'user' && this.enableUserMessageEdit) {
      this.onUserMessageEdit.emit(Math.floor((messageIndex - 1) / 2));
    }
  }

  private scrollToBottom(): void {
    requestAnimationFrame(() => {
      this.bottomSentinel()?.nativeElement?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
  }
}
