import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
  signal,
  ElementRef,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface FormFieldOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule],
  host: { dir: 'rtl' },
  template: `
    <div
      #container
      class="relative flex w-full min-w-0 flex-col items-start gap-[8px]"
      [class]="className"
    >
      <div
        [class]="'flex h-[60px] w-full items-center gap-[2px] rounded-[8px] border-solid bg-white px-[16px] py-3 transition-colors ' + borderClasses"
      >
        <div
          [class]="'flex flex-1 min-w-0 flex-col items-start justify-center gap-[2px] ' + (type === 'dropdown' ? 'pe-[28px]' : '')"
        >
          @if (hasValue || (hasError && type === 'dropdown')) {
            <label [for]="fieldId" class="flex w-full cursor-default items-center justify-start gap-1" dir="rtl">
              @if (required) {
                <span class="shrink-0 text-[14px] font-light text-[#ee6a5f]">*</span>
              }
              <span class="text-[14px] font-light leading-normal text-[#666]">{{ label }}</span>
            </label>
          }
          <div
            [class]="'flex w-full min-w-0 items-center justify-start ' + (!(hasValue || (hasError && type === 'dropdown')) ? 'gap-1' : '')"
          >
            @if (!(hasValue || (hasError && type === 'dropdown')) && required) {
              <span class="shrink-0 text-[18px] font-light text-[#ee6a5f]">*</span>
            }
            @if (type === 'text') {
              <input
                [id]="fieldId"
                type="text"
                [value]="value"
                (input)="valueChange.emit($any($event.target).value)"
                (focus)="setFocused(true)"
                (blur)="setFocused(false)"
                [placeholder]="!hasValue ? (placeholder ?? label) : undefined"
                [disabled]="disabled"
                dir="rtl"
                class="flex-1 min-w-0 bg-transparent text-start text-[#020140] outline-none placeholder:font-light placeholder:text-[#666] disabled:opacity-50"
                [style.font-size.px]="hasValue ? 20 : 18"
                [attr.aria-invalid]="hasError"
                [attr.aria-required]="required"
                [attr.aria-label]="label"
              />
            } @else {
              <button
                [id]="fieldId"
                type="button"
                (click)="!disabled && toggleDropdown()"
                (focus)="setFocused(true)"
                [disabled]="disabled"
                dir="rtl"
                class="flex flex-1 min-w-0 items-center justify-start gap-1 bg-transparent pe-[28px] text-start outline-none disabled:opacity-50"
                [style.font-size.px]="hasValue ? 20 : 18"
                [attr.aria-expanded]="isDropdownOpen()"
                aria-haspopup="listbox"
                [attr.aria-label]="label"
              >
                <span [class]="'truncate ' + (!hasValue ? 'font-light text-[#666]' : 'font-normal text-[#020140]')">
                  {{ hasValue ? resolvedDropdownLabel : (placeholder ?? label) }}
                </span>
              </button>
            }
          </div>
        </div>
        @if (type === 'dropdown') {
          <button
            type="button"
            (click)="!disabled && toggleDropdown()"
            [disabled]="disabled"
            class="absolute left-[12px] top-[18px] flex size-[24px] shrink-0 cursor-pointer items-center justify-center disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="סגור רשימה"
          >
            <img
              src="assets/images/chevron.svg"
              alt=""
              width="24"
              height="24"
              [class]="'size-full transition-transform ' + (isDropdownOpen() ? 'rotate-180' : '')"
              aria-hidden
            />
          </button>
        }
      </div>

      <div class="flex min-h-[8px] w-full flex-col gap-1">
        @if (hasError) {
          <div class="flex w-full items-center justify-start gap-1 rounded-[4px] bg-[#f7e6e6] px-[8px] py-[4px]" dir="rtl" role="alert">
            <img src="assets/images/ErrorRounded.svg" alt="" width="16" height="16" class="size-[16px] shrink-0" aria-hidden />
            <p class="flex-1 min-w-0 text-start text-[14px] font-normal leading-[16px] text-[#af0404]">{{ error }}</p>
          </div>
        }
        @if (note && !hasError) {
          <p class="text-start text-[14px] font-normal text-[#666]">{{ note }}</p>
        }
      </div>

      @if (type === 'dropdown' && isDropdownOpen() && options.length > 0) {
        <div
          class="absolute inset-x-0 top-[68px] z-50 max-h-[176px] overflow-y-auto overflow-x-clip rounded-[8px] border border-[#E1E9F3] border-solid bg-white px-px py-[8px] shadow-[0px_2px_24px_0px_rgba(200,200,200,0.5)]"
          dir="rtl"
          role="listbox"
        >
          @for (opt of options; track opt.value) {
            <button
              type="button"
              role="option"
              [attr.aria-selected]="opt.value === value"
              (click)="selectOption(opt)"
              [class]="'flex h-[40px] w-full items-center justify-start px-[16px] py-[8px] text-start text-[18px] font-light transition-colors hover:bg-[#f4f8fc] ' + (opt.value === value ? 'bg-[#eaf1fa] font-normal text-[#020140]' : 'text-[#666]')"
            >
              {{ opt.label }}
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class FormFieldComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() error?: string;
  @Input() note?: string;
  @Input() required = false;
  @Input() placeholder?: string;
  @Input() disabled = false;
  @Input() type: 'text' | 'dropdown' = 'text';
  @Input() options: FormFieldOption[] = [];
  @Input() className = '';
  @Input() dropdownLabel?: string;
  @Output() valueChange = new EventEmitter<string>();

  fieldId = `form-field-${Math.random().toString(36).slice(2, 9)}`;
  isDropdownOpen = signal(false);
  isFocused = signal(false);

  private containerRef = viewChild<ElementRef<HTMLDivElement>>('container');

  get hasValue(): boolean {
    return this.value.trim().length > 0;
  }
  get hasError(): boolean {
    return Boolean(this.error);
  }
  get isActive(): boolean {
    return this.isDropdownOpen() || this.isFocused();
  }
  get resolvedDropdownLabel(): string {
    const selected = this.options.find((o) => o.value === this.value);
    return this.dropdownLabel ?? selected?.label ?? this.value;
  }
  get borderClasses(): string {
    if (this.hasError) return 'border-2 border-[#ee6a5f]';
    if (this.note) return 'border border-[#ee6a5f]';
    if (this.isActive) return 'border border-[#3c65e3]';
    return 'border border-[#E1E9F3]';
  }

  setFocused(v: boolean): void {
    this.isFocused.set(v);
  }
  toggleDropdown(): void {
    this.isDropdownOpen.update((v) => !v);
  }
  selectOption(opt: FormFieldOption): void {
    this.valueChange.emit(opt.value);
    this.isDropdownOpen.set(false);
    this.isFocused.set(false);
  }

  @HostListener('document:mousedown', ['$event'])
  onDocumentClick(e: MouseEvent): void {
    const el = this.containerRef()?.nativeElement;
    if (el && !el.contains(e.target as Node)) {
      this.isDropdownOpen.set(false);
      this.isFocused.set(false);
    }
  }
}
