import {
  Component,
  EventEmitter,
  Input,
  Output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export const ACCEPTED_EXTENSIONS = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];
export const MAX_SIZE_MB = 8;

export type UploadStatus = 'idle' | 'uploading' | 'success' | 'error';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  const mb = bytes / (1024 * 1024);
  return mb.toFixed(2) + ' MB';
}

@Component({
  selector: 'app-file-upload-slot',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div dir="rtl" class="flex max-w-[333px] flex-1 flex-col gap-[var(--spacing-xs)]">
      <p class="text-right text-[17px] font-normal text-[var(--color-primary)]">
        {{ label }}
      </p>

      <div
        [class]="'flex h-[120px] cursor-pointer flex-col items-center justify-center gap-[var(--spacing-xs)] rounded-[8px] border bg-[var(--color-white)] px-6 py-5 transition-colors ' + (error ? 'border-2 border-[var(--color-error)]' : 'border-[var(--color-border)] hover:bg-[var(--color-bg-hover)]')"
        role="button"
        tabindex="0"
        aria-label="העלאת קובץ"
        (drop)="handleDrop($event)"
        (dragover)="handleDragOver($event)"
        (click)="triggerFileInput()"
        (keydown)="handleKeydown($event)"
      >
        <input
          #fileInput
          type="file"
          [attr.id]="uploadId"
          class="hidden"
          [accept]="accept"
          (change)="handleSelect($event)"
        />
        <img
          src="assets/images/icons/file-add.png"
          alt=""
          width="38"
          height="38"
          class="shrink-0"
          aria-hidden
        />
        <div class="flex flex-col items-center justify-center gap-[2px] text-center">
          <p class="text-[14px] font-normal text-[var(--color-muted)]">
            לחץ כאן להעלאה
          </p>
          <p class="text-[14px] font-normal text-[var(--color-muted)]">
            (PDF, DOC, JPG, PNG עד {{ maxSizeMb }} מ״ב)
          </p>
        </div>
      </div>

      @if (validationError() || error) {
        <div
          class="flex items-center justify-center gap-1 rounded-[4px] bg-[var(--color-bg-error)] px-[var(--spacing-xs)] py-[4px]"
          dir="rtl"
        >
          <p class="flex-1 text-right text-[14px] font-normal text-[var(--color-error)]">
            {{ error ?? validationError() }}
          </p>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" class="shrink-0">
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"
              fill="var(--color-error)"
            />
          </svg>
        </div>
      }

      @if (value) {
        <div
          class="flex w-full max-w-[349px] gap-3 items-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-4"
          dir="rtl"
        >
          <div
            class="flex min-w-0 flex-1 flex-col items-end text-right"
            [class.gap-2]="status() === 'uploading'"
            [class.gap-1]="status() !== 'uploading'"
          >
            <p class="w-full truncate text-end text-[14px] font-normal text-[var(--color-primary)]">
              {{ value.name }}
            </p>
            @if (status() === 'uploading') {
              <p class="text-right text-[14px] font-normal leading-normal text-[var(--color-accent-blue)]">
                <span>{{ progress() }}% מהקובץ עלה </span>
                <span class="text-[var(--color-primary)]/40">·</span>
                <span> {{ formatFileSize(value.size) }}</span>
              </p>
            }
            @if (status() === 'success') {
              <div class="flex items-center justify-end gap-1" dir="rtl">
                <p class="text-right text-[14px] font-normal text-[var(--color-success)]">
                  העלאה הסתיימה
                </p>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" class="shrink-0">
                  <path
                    d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"
                    fill="var(--color-success)"
                  />
                </svg>
              </div>
            }
            @if (status() === 'error') {
              <div class="flex items-center justify-end gap-1" dir="rtl">
                <p class="text-right text-[14px] font-normal text-[var(--color-error-alt)]">
                  העלאה נכשלה
                </p>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" class="shrink-0">
                  <path
                    d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"
                    fill="var(--color-error-alt)"
                  />
                </svg>
              </div>
            }
          </div>
          @if (status() === 'uploading') {
            <div class="relative size-8 shrink-0" aria-hidden>
              <svg class="size-8 -rotate-90" viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="14" stroke="var(--color-border)" stroke-width="2" fill="none" />
                <circle
                  cx="16"
                  cy="16"
                  r="14"
                  stroke="var(--color-accent-blue)"
                  stroke-width="2"
                  fill="none"
                  [attr.stroke-dasharray]="2 * Math.PI * 14"
                  [attr.stroke-dashoffset]="2 * Math.PI * 14 * (1 - progress() / 100)"
                  stroke-linecap="round"
                  class="transition-[stroke-dashoffset] duration-150"
                />
              </svg>
            </div>
          } @else {
            <button
              type="button"
              (click)="handleRemove($event)"
              class="flex size-8 shrink-0 items-center justify-center rounded p-0.5 hover:bg-[var(--color-bg-hover)]"
              aria-label="מחק קובץ"
            >
              <img
                src="assets/images/icons/mobile/delete.svg"
                alt=""
                width="32"
                height="32"
                class="size-8"
              />
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class FileUploadSlotComponent {
  @Input() label = '';
  @Input() value: File | null = null;
  @Input() error?: string;
  @Input() accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png';
  @Input() maxSizeMb = MAX_SIZE_MB;
  @Output() valueChange = new EventEmitter<File | null>();

  status = signal<UploadStatus>('idle');
  progress = signal(0);
  validationError = signal<string | null>(null);

  readonly Math = Math;
  readonly uploadId = `upload-${Math.random().toString(36).slice(2, 9)}`;
  private progressInterval: ReturnType<typeof setInterval> | null = null;

  validateFile(file: File): string | null {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !ACCEPTED_EXTENSIONS.includes(ext)) {
      return 'ניתן להעלות קובץ עם הסיומות PDF, DOC, DOCX, JPG, JPEG, PNG';
    }
    if (file.size > this.maxSizeMb * 1024 * 1024) {
      return `גודל מקסימלי ${this.maxSizeMb} מ״ב`;
    }
    return null;
  }

  processFile(file: File): void {
    const err = this.validateFile(file);
    if (err) {
      this.validationError.set(err);
      return;
    }
    this.validationError.set(null);
    this.valueChange.emit(file);
    this.status.set('uploading');
    this.progress.set(0);
    if (this.progressInterval) clearInterval(this.progressInterval);
    this.progressInterval = setInterval(() => {
      this.progress.update((p) => {
        if (p >= 100) {
          if (this.progressInterval) {
            clearInterval(this.progressInterval);
            this.progressInterval = null;
          }
          this.status.set('success');
          return 100;
        }
        return p + 10;
      });
    }, 120);
  }

  handleSelect(e: Event): void {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file) this.processFile(file);
  }

  handleDrop(e: DragEvent): void {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file) this.processFile(file);
  }

  handleDragOver(e: DragEvent): void {
    e.preventDefault();
  }

  handleRemove(e: Event): void {
    e.stopPropagation();
    this.valueChange.emit(null);
    this.status.set('idle');
    this.progress.set(0);
    this.validationError.set(null);
  }

  triggerFileInput(): void {
    document.getElementById(this.uploadId)?.click();
  }

  handleKeydown(e: KeyboardEvent): void {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.triggerFileInput();
    }
  }

  formatFileSize(bytes: number): string {
    return formatFileSize(bytes);
  }
}
