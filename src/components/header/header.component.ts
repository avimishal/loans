import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MigdalLogoComponent } from '../migdal-logo/migdal-logo.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MigdalLogoComponent],
  template: `
    <header
      class="sticky top-0 z-40 flex w-full items-center justify-between border-b border-[var(--color-border)] bg-white px-4 py-3 md:px-6"
      dir="rtl"
    >
      <div class="flex items-center gap-4">
        <button
          type="button"
          class="flex size-10 items-center justify-center rounded-full md:hidden"
          (click)="mobileMenuOpen.set(!mobileMenuOpen())"
          aria-label="תפריט"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <a (click)="goHome()" class="cursor-pointer" (keydown.enter)="goHome()" (keydown.space)="goHome(); $event.preventDefault()" tabindex="0">
          <app-migdal-logo />
        </a>
      </div>
      @if (showExitButton) {
        <button
          type="button"
          (click)="onExitClick.emit()"
          class="flex items-center gap-1.5 text-[14px] font-normal text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary)]"
        >
          <span>יציאה</span>
        </button>
      }
    </header>
  `,
})
export class HeaderComponent {
  @Input() showExitButton = false;
  @Output() onExitClick = new EventEmitter<void>();

  mobileMenuOpen = signal(false);

  constructor(private router: Router) {}

  goHome(): void {
    this.router.navigate(['/']);
  }
}
