import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { PreferencesChatComponent, type ChatItem, type ChatOption } from '../preferences-chat/preferences-chat.component';

const CHAT_STEPS: { question: string; options: ChatOption[] }[] = [
  {
    question: 'רוצה שנציע לך הצעה נוספת לפי העדפות שלך',
    options: [
      { value: 'yes', label: 'כן' },
      { value: 'self', label: 'לא, אני רוצה לבנות לעצמי לבד את ההצעה', goToSelf: true },
    ],
  },
  {
    question: 'רוצה להתחיל להחזיר רק בעוד מספר חודשים?\nאפשרי לדחות תשלום כדי להתארגן כלכלית',
    options: [
      { value: 'yes', label: 'כן' },
      { value: 'no', label: 'לא' },
    ],
  },
  {
    question: 'רוצה להתחיל עם החזרים קטנים – ורק בהמשך לשלם את הקרן?',
    options: [
      { value: 'yes', label: 'כן' },
      { value: 'no', label: 'לא' },
    ],
  },
  {
    question: 'רוצה להחזיר את כל הסכום בסוף התקופה?',
    options: [
      { value: 'yes', label: 'כן' },
      { value: 'no', label: 'לא' },
    ],
  },
  {
    question: 'איזה סוג ריבית עדיף לך?',
    options: [
      { value: 'fixed', label: 'קבועה - וודאות' },
      { value: 'variable', label: 'משתנה - עשויה להיות נמוכה יותר' },
    ],
  },
];

@Component({
  selector: 'app-preferences-chat-flow',
  standalone: true,
  imports: [PreferencesChatComponent],
  template: `
    <app-preferences-chat
      [messages]="chatHistory()"
      [currentQuestion]="currentStep()?.question"
      [selectedOption]="selectedOption()"
      [options]="currentStep()?.options ?? []"
      [isCalculating]="isCalculating()"
      [chatHeight]="chatHeight"
      [enableUserMessageEdit]="true"
      (onOptionSelect)="handleOptionSelect($event)"
      (onUserMessageEdit)="handleUserMessageEdit($event)"
    />
  `,
})
export class PreferencesChatFlowComponent {
  @Input() loanAmount = 0;
  @Input() loanMonths = 0;
  @Input() chatHeight = '400px';
  @Output() onComplete = new EventEmitter<void>();
  @Output() onSelfConfigure = new EventEmitter<void>();

  private chatStep = signal(0);
  private messages = signal<ChatItem[]>([]);
  selectedOption = signal<string | null>(null);
  isCalculating = signal(false);

  currentStep = computed(() => CHAT_STEPS[this.chatStep()]);

  chatHistory = computed(() => {
    const step = this.chatStep();
    const msgs = this.messages();
    const out: ChatItem[] = [];
    for (let i = 0; i < step; i++) {
      out.push({ type: 'system', text: CHAT_STEPS[i].question });
      if (msgs[i]) out.push(msgs[i]);
    }
    return out;
  });

  handleOptionSelect(opt: ChatOption): void {
    if (opt.goToSelf) {
      this.onSelfConfigure.emit();
      return;
    }
    this.selectedOption.set(opt.value);
    const stepData = CHAT_STEPS[this.chatStep()];
    const label = stepData?.options.find((o) => o.value === opt.value)?.label ?? opt.label;
    this.messages.update((m) => [...m, { type: 'user', text: label }]);

    if (this.chatStep() >= CHAT_STEPS.length - 1) {
      this.isCalculating.set(true);
      setTimeout(() => this.onComplete.emit(), 1500);
      return;
    }
    this.chatStep.update((s) => s + 1);
    this.selectedOption.set(null);
  }

  handleUserMessageEdit(stepIndex: number): void {
    this.chatStep.set(stepIndex);
    this.messages.update((m) => m.slice(0, stepIndex));
    this.selectedOption.set(null);
  }
}
