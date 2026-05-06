import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FormFieldComponent } from '../form-field/form-field.component';
import { CheckboxComponent } from '../checkbox/checkbox.component';
import { ActionButtonsComponent } from '../action-buttons/action-buttons.component';

export const ISRAELI_BANKS = [
  { value: 'leumi', label: 'בנק לאומי' },
  { value: 'hapoalim', label: 'בנק הפועלים' },
  { value: 'discount', label: 'בנק דיסקונט' },
  { value: 'mizrahi', label: 'בנק מזרחי טפחות' },
  { value: 'igud', label: 'בנק איגוד' },
  { value: 'massad', label: 'בנק מסד' },
  { value: 'post', label: 'בנק הדואר' },
  { value: 'jerusalem', label: 'בנק ירושלים' },
  { value: 'bezalel', label: 'בנק בצלאל' },
  { value: 'mercantile', label: 'מרכנטיל' },
  { value: 'first', label: 'בנק ראשון לציון' },
  { value: 'yavne', label: 'בנק יבנה' },
  { value: 'massaad', label: 'בנק massad' },
  { value: 'otsar', label: 'אוצר החייל' },
];

export interface BankDetailsSubmitData {
  bankName: string;
  branchNumber: string;
  accountNumber: string;
  sameAccount: boolean;
  repaymentBankName?: string;
  repaymentBranchNumber?: string;
  repaymentAccountNumber?: string;
}

const VALIDATION_NOTE = 'יש למלא את כל השדות המסומנים בכוכבית';

@Component({
  selector: 'app-bank-details-form',
  standalone: true,
  imports: [FormFieldComponent, CheckboxComponent, ActionButtonsComponent],
  host: { dir: 'rtl' },
  template: `
    <div class="flex w-full flex-col gap-6 md:gap-[40px]">
      <div class="flex w-full max-w-[400px] flex-col items-stretch gap-6 md:gap-[40px] md:self-start">
        <div class="w-full text-start">
          <h2 class="mb-2 md:mb-4 text-[16px] md:text-[17px] font-bold text-[var(--color-primary)]">
            פרטי חשבון בנק
          </h2>
          <p class="text-[15px] md:text-[18px] font-light leading-[1.7] text-[var(--color-primary)]">
            נעביר לך את התשלום בהעברה בנקאית
          </p>
        </div>

        <div class="flex flex-col gap-5 md:gap-8">
          <app-form-field
            label="שם הבנק"
            [value]="bankName()"
            (valueChange)="setBankName($event)"
            type="dropdown"
            [options]="ISRAELI_BANKS"
            placeholder="בחר בנק"
            [required]="true"
            [error]="showErrors && !bankName().trim() ? 'שדה חובה' : undefined"
            class="w-full max-w-[400px] min-w-0"
          />
          <app-form-field
            label="מספר סניף"
            [value]="branchNumber()"
            (valueChange)="setBranchNumber($event)"
            placeholder="הכנס מספר סניף"
            [required]="true"
            [error]="showErrors && !branchNumber().trim() ? 'שדה חובה' : undefined"
            class="w-full max-w-[400px] min-w-0"
          />
          <app-form-field
            label="מספר חשבון"
            [value]="accountNumber()"
            (valueChange)="setAccountNumber($event)"
            placeholder="הכנס מספר חשבון"
            [required]="true"
            [error]="showErrors && !accountNumber().trim() ? 'שדה חובה' : undefined"
            class="w-full max-w-[400px] min-w-0"
          />

          <label class="flex cursor-pointer items-start gap-3">
            <app-checkbox
              [checked]="sameAccount()"
              (checkedChange)="setSameAccount($event)"
              [size]="20"
              class="mt-1"
            />
            <span class="text-right text-[15px] md:text-[18px] font-light leading-[1.7] text-[var(--color-primary)]">
              חשבון זהה גם להעברת כספי ההלוואה וגם לגביית ההחזרים החודשיים
            </span>
          </label>

          @if (!sameAccount()) {
            <div class="mt-4 flex flex-col gap-2 md:gap-[8px]">
              <p class="text-right text-[15px] md:text-[18px] font-light leading-[1.7] text-[var(--color-primary)]">
                מלא את פרטי החשבון שממנו תבוצע <span class="font-bold">הגבייה</span>
              </p>
              <div class="flex flex-col gap-5 md:gap-6">
                <app-form-field
                  label="שם הבנק"
                  [value]="repaymentBankName()"
                  (valueChange)="setRepaymentBankName($event)"
                  type="dropdown"
                  [options]="ISRAELI_BANKS"
                  placeholder="בחר בנק"
                  [required]="true"
                  [error]="showErrors && !sameAccount() && !repaymentBankName().trim() ? 'שדה חובה' : undefined"
                  class="w-full max-w-[400px] min-w-0"
                />
                <app-form-field
                  label="מספר סניף"
                  [value]="repaymentBranchNumber()"
                  (valueChange)="setRepaymentBranchNumber($event)"
                  placeholder="הכנס מספר סניף"
                  [required]="true"
                  [error]="showErrors && !sameAccount() && !repaymentBranchNumber().trim() ? 'שדה חובה' : undefined"
                  class="w-full max-w-[400px] min-w-0"
                />
                <app-form-field
                  label="מספר חשבון"
                  [value]="repaymentAccountNumber()"
                  (valueChange)="setRepaymentAccountNumber($event)"
                  placeholder="הכנס מספר חשבון"
                  [required]="true"
                  [error]="showErrors && !sameAccount() && !repaymentAccountNumber().trim() ? 'שדה חובה' : undefined"
                  class="w-full max-w-[400px] min-w-0"
                />
              </div>
            </div>
          }
        </div>
      </div>

      <div class="flex min-h-[86px] w-full min-w-0 flex-col items-center justify-center gap-4 px-4 py-4 md:px-8">
        <app-action-buttons
          primaryLabel="להמשיך עם הצעה זו"
          (onPrimaryClick)="handleSubmit()"
          primaryMinWidth="256px"
          [validationNote]="validationNote() ?? undefined"
        />
      </div>
    </div>
  `,
})
export class BankDetailsFormComponent {
  @Input() loanAmount = 0;
  @Input() loanMonths = 0;
  @Output() onSubmit = new EventEmitter<BankDetailsSubmitData>();

  readonly ISRAELI_BANKS = ISRAELI_BANKS;

  bankName = signal('');
  branchNumber = signal('');
  accountNumber = signal('');
  sameAccount = signal(true);
  repaymentBankName = signal('');
  repaymentBranchNumber = signal('');
  repaymentAccountNumber = signal('');
  validationNote = signal<string | null>(null);

  get showErrors(): boolean {
    return this.validationNote() !== null;
  }

  setBankName(v: string): void {
    this.bankName.set(v);
    this.validationNote.set(null);
  }
  setBranchNumber(v: string): void {
    this.branchNumber.set(v);
    this.validationNote.set(null);
  }
  setAccountNumber(v: string): void {
    this.accountNumber.set(v);
    this.validationNote.set(null);
  }
  setSameAccount(v: boolean): void {
    this.sameAccount.set(v);
    this.validationNote.set(null);
  }
  setRepaymentBankName(v: string): void {
    this.repaymentBankName.set(v);
    this.validationNote.set(null);
  }
  setRepaymentBranchNumber(v: string): void {
    this.repaymentBranchNumber.set(v);
    this.validationNote.set(null);
  }
  setRepaymentAccountNumber(v: string): void {
    this.repaymentAccountNumber.set(v);
    this.validationNote.set(null);
  }

  handleSubmit(): void {
    const bankNameVal = this.bankName().trim();
    const branchVal = this.branchNumber().trim();
    const accountVal = this.accountNumber().trim();
    const same = this.sameAccount();
    const repaymentBank = this.repaymentBankName().trim();
    const repaymentBranch = this.repaymentBranchNumber().trim();
    const repaymentAccount = this.repaymentAccountNumber().trim();

    const isLoanAccountValid = bankNameVal && branchVal && accountVal;
    const isRepaymentAccountValid = repaymentBank && repaymentBranch && repaymentAccount;
    const isValid = isLoanAccountValid && (same || isRepaymentAccountValid);

    if (!isValid) {
      this.validationNote.set(VALIDATION_NOTE);
      return;
    }

    this.validationNote.set(null);
    const bankLabel = ISRAELI_BANKS.find((b) => b.value === bankNameVal)?.label ?? bankNameVal;
    const repaymentBankLabel = ISRAELI_BANKS.find((b) => b.value === repaymentBank)?.label ?? repaymentBank;

    this.onSubmit.emit({
      bankName: bankLabel,
      branchNumber: branchVal,
      accountNumber: accountVal,
      sameAccount: same,
      ...(same ? {} : {
        repaymentBankName: repaymentBankLabel,
        repaymentBranchNumber: repaymentBranch,
        repaymentAccountNumber: repaymentAccount,
      }),
    });
  }
}
