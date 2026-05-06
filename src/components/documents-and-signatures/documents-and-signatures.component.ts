import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { ActionButtonsComponent } from '../action-buttons/action-buttons.component';
import { CheckboxComponent } from '../checkbox/checkbox.component';
import { FileUploadSlotComponent } from '../file-upload-slot/file-upload-slot.component';
import { SignatureComponent } from '../signature/signature.component';

const DECLARATION_1_PARTS = {
  before1: 'קראתי את הצהרת המבוטח ואני מאשר/ת ומסכימ/ה לאמור בהן המידע נמסר מרצונך ובהסכמתך וישמש למטרות המפורטות ',
  after1: ', כדי ללמוד עוד על פרטיותך יש ללחוץ ',
};

const DECLARATION_2_PARTS = {
  before:
    'קראתי והסכמתי שלא תינתן הלוואה לעמית אם קיימים עיכולים/שעבודים בחשבון, או בהחזרי תכנית קודמת כהשתלמות (עד 68% בראיית נזילות מלא) במסלולים סגורים הלוואת הינה עד 78% מיתרת רכיב התגמולים בניכוי זכאות חוסך או מיתרת רכיב החשבון והעדכנית בניכוי השתלמות ',
};

@Component({
  selector: 'app-documents-and-signatures',
  standalone: true,
  imports: [
    ActionButtonsComponent,
    CheckboxComponent,
    FileUploadSlotComponent,
    SignatureComponent,
  ],
  template: `
    <div dir="rtl" class="flex flex-col gap-8">
      <div class="flex flex-wrap items-start justify-center gap-x-3 gap-y-4 md:flex-nowrap" dir="rtl">
        <div class="flex min-w-0 shrink-0 flex-col items-center px-1">
          <p class="whitespace-nowrap text-center text-[14px] font-normal text-[rgba(38,37,101,0.8)]">החזר חודשי משוער</p>
          <p class="text-center text-[18px] font-normal text-[var(--color-primary)]">{{ formatCurrency(monthlyPayment) }}</p>
        </div>
        <div class="flex min-w-0 shrink-0 flex-col items-center px-1">
          <p class="whitespace-nowrap text-center text-[14px] font-normal text-[rgba(38,37,101,0.8)]">סיום ההלוואה</p>
          <p class="text-center text-[18px] font-normal text-[var(--color-primary)]">{{ endDateStr }}</p>
        </div>
        <div class="flex min-w-0 shrink-0 flex-col items-center px-1">
          <p class="whitespace-nowrap text-center text-[14px] font-normal text-[rgba(38,37,101,0.8)]">תאריך תחילת תשלום</p>
          <p class="text-center text-[18px] font-normal text-[var(--color-primary)]">{{ startDateStr }}</p>
        </div>
        <div class="flex min-w-0 shrink-0 flex-col items-center px-1">
          <p class="whitespace-nowrap text-center text-[14px] font-normal text-[rgba(38,37,101,0.8)]">סוג מוצר</p>
          <p class="text-center text-[18px] font-normal text-[var(--color-primary)]">{{ productType }}</p>
        </div>
        <div class="flex min-w-0 shrink-0 flex-col items-center px-1">
          <p class="whitespace-nowrap text-center text-[14px] font-normal text-[rgba(38,37,101,0.8)]">סכום הלוואה</p>
          <p class="text-center text-[18px] font-normal text-[var(--color-primary)]">{{ formatCurrency(loanAmount) }}</p>
        </div>
        <div class="flex min-w-0 shrink-0 flex-col items-center px-1">
          <p class="whitespace-nowrap text-center text-[14px] font-normal text-[rgba(38,37,101,0.8)]">ריבית</p>
          <p class="text-center text-[18px] font-normal text-[var(--color-primary)]">{{ interestRate }}</p>
        </div>
        <div class="flex min-w-0 shrink-0 flex-col items-center px-1">
          <p class="whitespace-nowrap text-center text-[14px] font-normal text-[rgba(38,37,101,0.8)]">סוג הלוואה</p>
          <p class="text-center text-[18px] font-normal text-[var(--color-primary)]">{{ loanType }}</p>
        </div>
      </div>

      <div>
        <h3 class="mb-4 text-right text-[18px] font-bold text-[var(--color-primary)]">העלאת מסמכים</h3>
        <div class="flex flex-col gap-4 md:flex-row">
          <app-file-upload-slot
            label="דוח נתוני אשראי מבנק ישראל"
            [value]="file1()"
            (valueChange)="setFile1($event)"
            [maxSizeMb]="8"
            [error]="showErrors() && !file1() ? 'שדה חובה' : undefined"
          />
          <app-file-upload-slot
            label="הרשאת ניהול חשבון *"
            [value]="file2()"
            (valueChange)="setFile2($event)"
            [maxSizeMb]="8"
            [error]="showErrors() && !file2() ? 'שדה חובה' : undefined"
          />
        </div>
      </div>

      <div>
        <h3 class="mb-4 text-right text-[18px] font-bold text-[var(--color-primary)]">חתימות</h3>
        <div class="flex flex-col gap-4">
          <div [class]="showErrors() && !declaration1() ? 'rounded-[8px] border-2 border-[#ee6a5f] p-3' : ''">
            <label class="flex cursor-pointer items-start gap-3">
              <app-checkbox
                [checked]="declaration1()"
                (checkedChange)="setDeclaration1($event)"
                [size]="20"
                className="mt-1"
              />
              <span class="text-right text-[16px] font-normal leading-[1.7] text-[var(--color-primary)]">
                {{ DECLARATION_1_PARTS.before1 }}
                <button
                  type="button"
                  (click)="onTermsClick.emit(); $event.preventDefault(); $event.stopPropagation()"
                  aria-label="למידע נוסף על פרטיות ולחץ כאן"
                  class="inline text-[#3369FF] underline hover:opacity-80"
                >
                  כאן
                </button>
                {{ DECLARATION_1_PARTS.after1 }}
                <button
                  type="button"
                  (click)="onTermsClick.emit(); $event.preventDefault(); $event.stopPropagation()"
                  aria-label="למידע נוסף על פרטיותך"
                  class="inline text-[#3369FF] underline hover:opacity-80"
                >
                  כאן
                </button>
              </span>
            </label>
          </div>
          <div [class]="showErrors() && !declaration2() ? 'rounded-[8px] border-2 border-[#ee6a5f] p-3' : ''">
            <label class="flex cursor-pointer items-start gap-3">
              <app-checkbox
                [checked]="declaration2()"
                (checkedChange)="setDeclaration2($event)"
                [size]="20"
                className="mt-1"
              />
              <span class="text-right text-[16px] font-normal leading-[1.7] text-[var(--color-primary)]">
                {{ DECLARATION_2_PARTS.before }}
                <button
                  type="button"
                  (click)="onTermsClick.emit(); $event.preventDefault(); $event.stopPropagation()"
                  aria-label="לקריאת התנאים"
                  class="inline text-[#3369FF] underline hover:opacity-80"
                >
                  כאן
                </button>
              </span>
            </label>
          </div>
        </div>
      </div>

      <app-signature
        [value]="signature()"
        (valueChange)="setSignature($event)"
        className="w-full min-w-0 max-w-[349px]"
        [error]="showErrors() && !signature().trim() ? 'שדה חובה' : undefined"
      />

      <app-action-buttons
        primaryLabel="סיום"
        (onPrimaryClick)="handleFinish()"
        primaryMinWidth="200px"
        [validationNote]="validationNote() ?? undefined"
      />
    </div>
  `,
})
export class DocumentsAndSignaturesComponent {
  @Input() loanAmount = 0;
  @Input() loanMonths = 0;
  @Input() monthlyPayment = 0;
  @Input() productType = 'גמל';
  @Input() interestRate = '2%';
  @Input() loanType = 'שפיצר';
  @Output() onTermsClick = new EventEmitter<void>();
  @Output() onFinish = new EventEmitter<void>();

  readonly DECLARATION_1_PARTS = DECLARATION_1_PARTS;
  readonly DECLARATION_2_PARTS = DECLARATION_2_PARTS;

  declaration1 = signal(false);
  declaration2 = signal(false);
  signature = signal('');
  file1 = signal<File | null>(null);
  file2 = signal<File | null>(null);
  validationNote = signal<string | null>(null);

  showErrors = () => this.validationNote() !== null;

  get endDateStr(): string {
    const d = new Date();
    d.setMonth(d.getMonth() + this.loanMonths);
    return d.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: '2-digit' }).replace(/\u200f/g, '');
  }

  get startDateStr(): string {
    return new Date().toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: '2-digit' }).replace(/\u200f/g, '');
  }

  formatCurrency(v: number): string {
    return new Intl.NumberFormat('he-IL').format(v) + ' ₪';
  }

  setFile1(f: File | null): void {
    this.file1.set(f);
    this.validationNote.set(null);
  }

  setFile2(f: File | null): void {
    this.file2.set(f);
    this.validationNote.set(null);
  }

  setDeclaration1(v: boolean): void {
    this.declaration1.set(v);
    this.validationNote.set(null);
  }

  setDeclaration2(v: boolean): void {
    this.declaration2.set(v);
    this.validationNote.set(null);
  }

  setSignature(v: string): void {
    this.signature.set(v);
    this.validationNote.set(null);
  }

  handleFinish(): void {
    const canFinish =
      this.declaration1() &&
      this.declaration2() &&
      this.signature().trim().length > 0 &&
      this.file1() &&
      this.file2();
    if (!canFinish) {
      this.validationNote.set('יש למלא את כל השדות המסומנים בכוכבית');
      return;
    }
    this.validationNote.set(null);
    this.onFinish.emit();
  }
}
