import {
  Component,
  Input,
  signal,
  effect,
  ElementRef,
  viewChild,
  HostListener,
} from '@angular/core';

@Component({
  selector: 'app-info-tooltip',
  standalone: true,
  template: `
    <div class="relative shrink-0" #container>
      <button
        type="button"
        (click)="toggle()"
        class="flex shrink-0 cursor-pointer items-center justify-center transition-opacity hover:opacity-80"
        [style.width.px]="effectiveIconSize"
        [style.height.px]="effectiveIconSize"
        [attr.aria-label]="ariaLabel ?? 'מידע על ' + title"
      >
        <img [src]="effectiveIconSrc" alt="" [width]="effectiveIconSize" [height]="effectiveIconSize" aria-hidden />
      </button>

      @if (open() || isClosing()) {
        <div
          dir="rtl"
          [style]="tooltipStyle()"
          class="z-50 w-[280px] rounded-[4px] border border-[#E1E9F3] bg-white p-4 shadow-[0px_0px_24px_0px_rgba(200,200,200,0.5)]"
          [class]="isClosing() ? 'animate-tooltip-out' : 'animate-tooltip-in'"
        >
          <button
            type="button"
            (click)="close()"
            class="absolute end-2 top-2 flex size-6 items-center justify-center rounded hover:bg-[#f4f8fc]"
            aria-label="סגירה"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M18 6L6 18M6 6l12 12" stroke="#020140" stroke-width="2" stroke-linecap="round" />
            </svg>
          </button>
          <div class="flex flex-col gap-1 pt-6 text-right">
            <p class="text-[14px] font-bold text-[#262565]">{{ title }}</p>
            <p class="text-[14px] font-normal leading-normal text-[#262565]">{{ body }}</p>
          </div>
        </div>
      }
    </div>
  `,
})
export class InfoTooltipComponent {
  @Input() title = '';
  @Input() body = '';
  @Input() iconSrc = 'assets/images/icons/24.svg';
  @Input() iconSize = 24;
  @Input() triggerVariant: 'default' | 'status' = 'default';
  @Input() ariaLabel?: string;

  open = signal(false);
  isClosing = signal(false);
  tooltipStyle = signal<Record<string, string>>({});

  private containerRef = viewChild<ElementRef>('container');
  private readonly TOOLTIP_WIDTH = 280;
  private readonly TOOLTIP_HEIGHT_ESTIMATE = 120;
  private readonly GAP = 2;
  private readonly VIEWPORT_PADDING = 8;

  get effectiveIconSrc(): string {
    return this.triggerVariant === 'status' ? 'assets/images/Status.png' : this.iconSrc;
  }
  get effectiveIconSize(): number {
    return this.triggerVariant === 'status' ? 20 : this.iconSize;
  }

  constructor() {
    effect(() => {
      const o = this.open();
      const c = this.isClosing();
      if ((!o && !c) || !this.containerRef()?.nativeElement) return;
      this.updatePosition();
    });
  }

  toggle(): void {
    if (this.open()) this.close();
    else this.open.set(true);
  }

  close(): void {
    this.isClosing.set(true);
    setTimeout(() => {
      this.open.set(false);
      this.isClosing.set(false);
    }, 180);
  }

  private updatePosition(): void {
    const el = this.containerRef()?.nativeElement;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const spaceBottom = vh - rect.bottom - this.GAP;
    const spaceTop = rect.top - this.GAP;
    const idealLeft = rect.left + rect.width / 2 - this.TOOLTIP_WIDTH / 2;
    const left = Math.max(
      this.VIEWPORT_PADDING,
      Math.min(vw - this.TOOLTIP_WIDTH - this.VIEWPORT_PADDING, idealLeft)
    );
    const idealTop = rect.top + rect.height / 2 - this.TOOLTIP_HEIGHT_ESTIMATE / 2;
    const top = Math.max(
      this.VIEWPORT_PADDING,
      Math.min(vh - this.TOOLTIP_HEIGHT_ESTIMATE - this.VIEWPORT_PADDING, idealTop)
    );
    this.tooltipStyle.set({
      position: 'fixed',
      left: `${left}px`,
      top: `${rect.bottom + this.GAP}px`,
    });
  }

  @HostListener('document:mousedown', ['$event'])
  onDocumentClick(e: MouseEvent): void {
    const el = this.containerRef()?.nativeElement;
    if (el && !el.contains(e.target) && (this.open() || this.isClosing())) {
      this.close();
    }
  }
}
