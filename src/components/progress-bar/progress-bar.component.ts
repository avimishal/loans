import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface ProgressStage {
  title: string;
  status: 'complete' | 'current' | 'pending';
}

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  template: `
    <div dir="rtl" class="flex w-full items-center justify-between rounded-[8px] bg-white px-5 pb-2 pt-3 shadow-[0px_2px_24px_0px_rgba(200,200,200,0.5)] md:hidden">
      <p class="shrink-0 text-right text-[14px] font-normal leading-7 tracking-[0.14px] text-[var(--color-primary)]">
        {{ currentStage?.title ?? stages[0]?.title ?? '' }}
      </p>
      <div class="flex items-center gap-[4px]">
        @for (stage of stages; track $index) {
          <div
            [class]="'h-[10px] shrink-0 rounded-[10px] ' + (stage.status === 'current' ? 'w-[36px] bg-[var(--color-accent-blue)]' : 'size-[10px] bg-[#ecf0fc]')"
            aria-hidden
          ></div>
        }
      </div>
    </div>
    <div class="hidden flex-col items-start gap-0 md:flex" dir="rtl">
      @for (stage of stages; track $index) {
        <div class="flex flex-col items-start">
          @if (onStepClick) {
            <button
              type="button"
              (click)="onStepClick.emit($index)"
              [attr.aria-label]="'שלב ' + ($index + 1) + ': ' + stage.title"
              class="flex cursor-pointer items-center gap-4 border-0 bg-transparent p-0 text-right hover:opacity-80"
            >
              <div [class]="'relative flex size-[32px] shrink-0 items-center justify-center rounded-full ' + (stage.status === 'current' ? 'bg-[#e1e9f3]' : 'bg-[#fbfbfb]')" aria-hidden>
                @if (stage.status === 'pending') {
                  <img src="assets/images/State empty.png" alt="" width="32" height="32" class="size-full" aria-hidden />
                } @else if (stage.status === 'complete') {
                  <img src="assets/images/Complete.png" alt="" width="32" height="32" class="size-full" aria-hidden />
                } @else {
                  <img src="assets/images/State.png" alt="" width="32" height="32" class="size-full" aria-hidden />
                }
              </div>
              <p [class]="'min-w-[150px] shrink-0 text-right text-[17px] leading-[18.6px] ' + getStageTextClass(stage)">
                {{ stage.title }}
              </p>
            </button>
          } @else {
            <div class="flex items-center gap-4">
              <div [class]="'relative flex size-[32px] shrink-0 items-center justify-center rounded-full ' + (stage.status === 'current' ? 'bg-[#e1e9f3]' : 'bg-[#fbfbfb]')" aria-hidden>
                @if (stage.status === 'pending') {
                  <img src="assets/images/State empty.png" alt="" width="32" height="32" class="size-full" aria-hidden />
                } @else if (stage.status === 'complete') {
                  <img src="assets/images/Complete.png" alt="" width="32" height="32" class="size-full" aria-hidden />
                } @else {
                  <img src="assets/images/State.png" alt="" width="32" height="32" class="size-full" aria-hidden />
                }
              </div>
              <p [class]="'min-w-[150px] shrink-0 text-right text-[17px] leading-[18.6px] ' + getStageTextClass(stage)">
                {{ stage.title }}
              </p>
            </div>
          }
          @if ($index < stages.length - 1) {
            <div class="flex w-8 justify-center">
              <div [class]="'h-[24px] w-[2px] shrink-0 ' + (stage.status === 'complete' ? 'bg-[#3c65e3]' : 'bg-[#e1e9f3]')"></div>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class ProgressBarComponent {
  @Input() stages: ProgressStage[] = [];
  @Output() onStepClick = new EventEmitter<number>();

  get currentStage(): ProgressStage | undefined {
    return this.stages.find((s) => s.status === 'current');
  }

  getStageTextClass(stage: ProgressStage): string {
    if (stage.status === 'current') return 'font-bold text-[var(--color-primary)]';
    if (stage.status === 'complete') return 'font-normal text-[var(--color-primary)]';
    return 'font-light text-[#a4a4a4]';
  }
}
