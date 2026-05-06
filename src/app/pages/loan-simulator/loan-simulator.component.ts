import {
  Component,
  OnInit,
  OnDestroy,
  signal,
  computed,
  inject,
  effect,
  HostListener,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../../components/header/header.component';
import { ExitProcessWarningModalComponent } from '../../../components/exit-process-warning-modal/exit-process-warning-modal.component';
import { LoanSimulatorOpeningScreenComponent } from '../../../components/loan-simulator-opening-screen/loan-simulator-opening-screen.component';
import { LoaderComponent } from '../../../components/loader/loader.component';
import { StopStateScreenComponent } from '../../../components/stop-state-screen/stop-state-screen.component';
import { SystemErrorModalComponent } from '../../../components/system-error-modal/system-error-modal.component';
import { ProgressBarComponent, type ProgressStage } from '../../../components/progress-bar/progress-bar.component';
import { SliderFieldComponent } from '../../../components/slider-field/slider-field.component';
import { ActionButtonsComponent } from '../../../components/action-buttons/action-buttons.component';
import { ButtonComponent } from '../../../components/button/button.component';
import { LoanOfferCardComponent, LOAN_OFFER_DATA_VARIANTS } from '../../../components/loan-offer-card/loan-offer-card.component';
import { SummaryValueCardComponent } from '../../../components/summary-value-card/summary-value-card.component';
import { PreferencesChatFlowComponent } from '../../../components/preferences-chat-flow/preferences-chat-flow.component';
import { SelfConfigureProductSelectionComponent } from '../../../components/self-configure-product-selection/self-configure-product-selection.component';
import { OfferDetailsSummaryComponent } from '../../../components/offer-details-summary/offer-details-summary.component';
import { BankDetailsFormComponent } from '../../../components/bank-details-form/bank-details-form.component';
import { OpenBankingIntroComponent } from '../../../components/open-banking-intro/open-banking-intro.component';
import { DocumentsAndSignaturesComponent } from '../../../components/documents-and-signatures/documents-and-signatures.component';
import { CompletionScreenComponent } from '../../../components/completion-screen/completion-screen.component';
import { OpenFinanceConnectModalComponent } from '../../../components/open-finance-connect-modal/open-finance-connect-modal.component';
import { TermsOfUsePopupComponent } from '../../../components/terms-of-use-popup/terms-of-use-popup.component';
import { AmortizationSchedulePopupComponent } from '../../../components/amortization-schedule-popup/amortization-schedule-popup.component';
import type { ProductItem } from '../../../components/product-display-card/product-display-card.component';
import type { ProductConditions } from '../../../components/offer-details-summary/offer-details-summary.component';
import type { ScheduleProduct } from '../../../components/amortization-schedule/amortization-schedule.component';

const PROGRESS_STAGES = [
  'בירור צרכים',
  'פרטי הלוואה',
  'פרטי בנק',
  'מסמכים והצהרות',
  'סיום',
] as const;

const DECLARATIONS_CONTENT = [
  'חיווי אשראי - לצורך בדיקת הבקשה אנו מתכוונים לפנות ללשכת האשראי קופאס בי.די.אי בע"מ על מנת לקבל חיווי אשראי בשאלה אם להתקשר איתך בעסקת אשראי. מובהר בזאת שלצורך קבלת החיווי לשכת האשראי תגיש לבנק ישראל בקשה לקבלת נתוני אשראי לגביך הכלולים במאגר. הפנייה ללשכת אשראי לצורך קבלת חיווי הינה בכל מקרה של בקשה לקבלת הלוואה באמצעות החברה.',
  'המידע אשר הלווה מסר או שהתקבל לגביו, מכל גורם וצד שלישי, בקשר לבקשת ההלוואה והסכם ההלוואה, לרבות פרטים אישיים ומידע רגיש כהגדרתו בחוק הגנת הפרטיות, התשמ"א – 1981, מידע לפי חוק נתוני אשראי, התשע"ו 2016- ומידע שנמצא במאגרי המידע של החברה ו/או מי מהתאגידים בקבוצת מגדל ("המידע") יישמר במאגרי מידע ממוחשבים של החברה ו/או של מי מהתאגידים האחרים בקבוצת מגדל.',
  'הלווה מסכים לכך שהחברה תהיה רשאית לעשות שימוש במידע לצורך: (1) ביצוע הסכם ההלוואה, לרבות על ידי גורמים חיצוניים שיבצעו זאת עבורה ו-(2) עמידה בהוראות הדין, ובכלל זה העברת מידע למאגר המידע בהתאם לחוק נתוני אשראי, התשע"ו - 2016.',
  'הלווה מצהיר כי הוא מוסר את המידע מרצונו וידוע לו כי לא חלה עליו כל חובה חוקית למוסרו. יחד עם זאת, הימנעות ממסירת המידע יכולה לגרום שלא יהיה ניתן לספק ללווה שירותים ו/או הטבות, בכלל או באופן חלקי, ובכלל זה העמדת ההלוואה וביצוע הסכם זה.',
  'בנוסף, ככל שהלווה אישר באופן מפורש דבר זה: (1) החברה (וכן תאגידים אחרים מקבוצת מגדל שלגביהם ניתנה באופן ספציפי הסכמה כאמור), יהיו רשאים להשתמש במידע לצורך הצעות נוספות לרבות הצעות למוצרי חיסכון, פנסיה, ביטוח, אשראי, מתן הטבות, שיפור השירות, מניעת הונאות, קשרי לקוחות, עריכת סקרים ומחקרים ולדיוור ישיר - והכל בכפוף ובהתאם להסכמת הלווה ולהוראות הדין ו-(2) החברה תהיה רשאית למסור את המידע לסוכן המטפל עבור הלווה בפוליסות ובתוכניות שנרכשו מהחברה.',
  'מבלי לגרוע מכלליות האמור לעיל, הלווה מאשר שידוע לו שהחברה אוגרת ועושה שימוש במידע המתקבל אצלה או אצל תאגידים אחרים בקבוצת מגדל בקשר עם הלווה מצווים שיפוטיים ורשויות מוסמכות ובכלל זה מכוח הוראות חוק ההוצאה לפועל, פקודת המיסים (גביה), תקנות סדר הדין אזרחי וחוק נתוני אשראי.',
  'הלווה יהיה רשאי לבקש בכל עת מהחברה ובאמצעותה להסיר אותו מרשימת הדיוור האמורה, ולהגביל את השימוש במידע לנדרש לצורך ניהול ההלוואה.',
];

const INFO_LIQUID = {
  title: 'כספים נזילים',
  body: 'אלו כספים שניתן לגשת אליהם במהירות ובקלות, כמו מזומן או כסף בחשבון בנק.',
};

const INFO_ILLIQUID = {
  title: 'כספים לא נזילים',
  body: 'אלו כספים שאינם ניתנים למשיכה מיידית, כמו כספים בקופות גמל או קרנות השתלמות.',
};

const MOCK_MULTI_PRODUCTS: ProductItem[] = [
  { id: '1', name: 'קרן השתלמות', fundId: '2143245453', fundStatus: 'liquid', maxWithdrawal: 70000 },
  { id: '2', name: 'קופת גמל להשקעה', fundId: '654655764', fundStatus: 'liquid', maxWithdrawal: 210000 },
  { id: '3', name: 'קרן השתלמות', fundId: '2978756434', fundStatus: 'illiquid', maxWithdrawal: 140000 },
  { id: '4', name: 'קופת גמל להשקעה', fundId: '3124567890', fundStatus: 'illiquid', maxWithdrawal: 95000 },
];

const MOCK_SINGLE_PRODUCTS: ProductItem[] = [
  { id: '1', name: 'קרן השתלמות', fundId: '2978756434', fundStatus: 'illiquid', maxWithdrawal: 140000 },
];

type ViewMode =
  | 'offers'
  | 'preferences-chat'
  | 'self-product'
  | 'offer-details'
  | 'bank-details'
  | 'open-banking-intro'
  | 'documents'
  | 'completion';

type Scenario = 'no-accounts' | 'system-error' | 'single-account' | 'multi-accounts';

@Component({
  selector: 'app-loan-simulator',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ExitProcessWarningModalComponent,
    LoanSimulatorOpeningScreenComponent,
    LoaderComponent,
    StopStateScreenComponent,
    SystemErrorModalComponent,
    ProgressBarComponent,
    SliderFieldComponent,
    ActionButtonsComponent,
    ButtonComponent,
    LoanOfferCardComponent,
    SummaryValueCardComponent,
    PreferencesChatFlowComponent,
    SelfConfigureProductSelectionComponent,
    OfferDetailsSummaryComponent,
    BankDetailsFormComponent,
    OpenBankingIntroComponent,
    DocumentsAndSignaturesComponent,
    CompletionScreenComponent,
    OpenFinanceConnectModalComponent,
    TermsOfUsePopupComponent,
    AmortizationSchedulePopupComponent,
  ],
  template: `
    <main dir="rtl" class="relative flex min-h-screen w-full flex-col bg-white">
      <!-- Loader -->
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-white transition-opacity duration-500 ease-out"
        [class.opacity-0]="!showLoader()"
        [class.pointer-events-none]="!showLoader()"
        [class.opacity-100]="showLoader()"
        aria-hidden="!showLoader()"
        aria-busy="showLoader()"
      >
        <app-loader [width]="68" [height]="310" />
      </div>

      <div class="sticky top-0 z-20 shrink-0 bg-white">
        <app-header
          [showExitButton]="!showOpeningScreen() && viewMode() !== 'completion' && isInProcess()"
          (onExitClick)="exitWarningOpen.set(true)"
        />
      </div>

      <!-- Opening screen -->
      @if (showOpeningScreen()) {
        <app-loan-simulator-opening-screen
          [showBackButton]="true"
          (onStart)="handleStartFromOpeningScreen()"
          (onBackToHome)="router.navigate(['/'])"
        />
      }

      <!-- No accounts error -->
      @if (showNoAccountsError()) {
        <div class="relative z-10 mt-8 flex flex-1 flex-col items-center justify-center px-4 pb-8">
          <app-stop-state-screen
            title="לצערנו לא ניתן להמשיך"
            subtitle="לא נמצאו הלוואות"
            [primaryButton]="noAccountsPrimaryButton"
          />
        </div>
      }

      <!-- System error modal -->
      @if (showSystemErrorModal()) {
        <app-system-error-modal
          [isOpen]="showSystemErrorModal()"
          (onClose)="router.navigate(['/'])"
          (onContinue)="router.navigate(['/'])"
        />
      }

      @if (!showOpeningScreen() && !showNoAccountsError() && !showSystemErrorModal()) {
        <div class="relative z-10 mt-4 flex w-full flex-1 flex-col items-center gap-8 px-4 pb-8 md:px-16 md:pb-12">
          <!-- Progress bar (mobile) -->
          @if (viewMode() !== 'completion' && step() !== 1) {
            <div class="sticky top-[60px] z-10 -mx-4 w-[calc(100%+2rem)] bg-white py-2 md:hidden">
              <app-progress-bar [stages]="progressStages()" (onStepClick)="handleStepClick($event)" />
            </div>
          }

          <!-- Title -->
          @if (viewMode() !== 'completion') {
            <div class="flex max-w-[1200px] flex-col items-center gap-8 text-center">
              <h1 class="text-[48px] font-bold leading-[51px] tracking-[-0.48px] text-[var(--color-primary)]">
                {{ step() === 3 ? 'לקיחת הלוואה' : 'קבלת הלוואה מהירה' }}
              </h1>
              <p class="max-w-[1200px] text-[24px] font-light leading-[32px] tracking-[0.24px] text-[var(--color-primary)]">
                @if (step() === 1) {
                  כנגד מוצרי החיסכון שלך במגדל
                } @else if (step() === 2) {
                  על בסיס מוצרי החיסכון שברשותך במגדל, באפשרותך לקבל הלוואה עד לסכום של 100,000 ש״ח.
                } @else {
                  <span class="flex flex-wrap items-center justify-center gap-x-10 gap-y-2">
                    <span><span class="font-light">סכום: </span><span class="text-[26px] font-bold">{{ formatCurrency(displayLoanAmount()) }}</span></span>
                    <span><span class="font-light">החזר: </span><span class="text-[26px] font-bold">{{ loanMonths() }} חודשים</span></span>
                  </span>
                }
              </p>
            </div>
          }

          <!-- Main card -->
          <div class="w-full max-w-[900px] rounded-[12px] bg-white p-6 shadow-[0px_0px_12px_0px_rgba(0,0,0,0.1)] md:p-8">
            @if (step() === 1) {
              <div class="flex flex-col gap-8">
                <div class="max-h-[400px] overflow-y-auto">
                  <h2 class="mb-4 text-right text-[18px] font-bold leading-[1.3] text-[var(--color-primary)]">שימוש במידע:</h2>
                  <ul class="list-disc space-y-3 ps-6 text-right text-[18px] font-light leading-[1.7] text-[var(--color-primary)]">
                    @for (item of DECLARATIONS_CONTENT; track $index) {
                      <li>{{ item }}</li>
                    }
                  </ul>
                </div>
                <app-action-buttons
                  primaryLabel="יש אישור, נמשיך"
                  (onPrimaryClick)="setStep(2)"
                  secondaryLabel="סיום"
                  (onSecondaryClick)="router.navigate(['/'])"
                  primaryMinWidth="200px"
                />
              </div>
            } @else if (step() === 2) {
              <div dir="rtl" class="mx-auto flex w-full max-w-[500px] flex-col items-stretch gap-[40px]">
                <app-slider-field
                  label="בחר את סכום ההלוואה הרצוי"
                  [value]="loanAmount()"
                  [min]="1000"
                  [max]="100000"
                  (valueChange)="loanAmount.set($event)"
                  variant="currency"
                  hint="יש לבחור סכום בין 1,000 ₪ ל- 100,000 ₪"
                />
                <app-slider-field
                  label="לכמה חודשים?"
                  [value]="loanMonths()"
                  [min]="14"
                  [max]="84"
                  (valueChange)="loanMonths.set($event)"
                  variant="months"
                  hint="יש לבחור בין 14 ל- 84 חודשים"
                />
                <div class="flex justify-center">
                  <app-action-buttons
                    primaryLabel="המשך"
                    (onPrimaryClick)="setStep(3)"
                    primaryMinWidth="256px"
                  />
                </div>
              </div>
            } @else if (viewMode() === 'preferences-chat') {
              <div class="flex flex-col gap-8">
                <app-preferences-chat-flow
                  [loanAmount]="loanAmount()"
                  [loanMonths]="loanMonths()"
                  (onComplete)="viewMode.set('offers')"
                  (onSelfConfigure)="viewMode.set('self-product')"
                />
              </div>
            } @else if (viewMode() === 'self-product') {
              <div class="flex flex-col items-center gap-8">
                <app-self-configure-product-selection
                  [loanMonths]="loanMonths()"
                  [products]="displayProducts()"
                  (onMonthsChange)="loanMonths.set($event)"
                  (onContinue)="handleSelfConfigureContinue($event)"
                />
              </div>
            } @else if (viewMode() === 'offer-details') {
              <div class="flex flex-col gap-8">
                <app-offer-details-summary
                  [products]="filteredProductsForOffer()"
                  [conditions]="selfConditions()"
                  [loanMonths]="loanMonths()"
                  (onContinueToBank)="viewMode.set('bank-details')"
                  (onScheduleClick)="openSchedulePopup($event)"
                />
              </div>
            } @else if (viewMode() === 'bank-details') {
              <div class="flex w-full flex-col items-stretch gap-6 md:items-start md:gap-8" dir="rtl">
                <app-bank-details-form
                  [loanAmount]="displayLoanAmount()"
                  [loanMonths]="loanMonths()"
                  (onSubmit)="handleBankSubmit()"
                />
              </div>
            } @else if (viewMode() === 'open-banking-intro') {
              <div class="flex flex-col gap-8">
                <app-open-banking-intro
                  [loanAmount]="displayLoanAmount()"
                  [loanMonths]="loanMonths()"
                  (onConfirm)="openFinanceModalOpen.set(true)"
                  (onCancel)="viewMode.set('bank-details')"
                />
              </div>
            } @else if (viewMode() === 'documents') {
              <div class="flex flex-col gap-8">
                <app-documents-and-signatures
                  [loanAmount]="displayLoanAmount()"
                  [loanMonths]="loanMonths()"
                  [monthlyPayment]="effectiveMonthlyPayment() || totalMonthly()"
                  (onTermsClick)="termsPopupOpen.set(true)"
                  (onFinish)="viewMode.set('completion')"
                />
              </div>
            } @else if (viewMode() === 'completion') {
              <div class="flex flex-col gap-8">
                <app-completion-screen
                  [loanAmount]="displayLoanAmount()"
                  [loanMonths]="loanMonths()"
                  [monthlyPayment]="effectiveMonthlyPayment() || totalMonthly()"
                  (onPersonalArea)="router.navigate(['/'])"
                  (onDownloadForm)="window.open('/#download-form', '_blank')"
                  (onAmortizationSchedule)="openCompletionSchedule()"
                  (onAnotherLoan)="handleAnotherLoan()"
                />
              </div>
            } @else {
              <!-- Step 3 - Loan offers -->
              <div class="flex flex-col items-center gap-8">
                <div class="flex w-full max-w-[606px] flex-col items-center gap-6">
                  @if (scenario() === 'multi-accounts') {
                    <app-loan-offer-card
                      [offer]="LOAN_OFFER_DATA_VARIANTS['liquid']"
                      [selectedRate]="liquidRate()"
                      [isExpanded]="liquidExpanded()"
                      [infoContent]="INFO_LIQUID"
                      [loanMonths]="loanMonths()"
                      (rateChange)="liquidRate.set($event)"
                      (toggleExpand)="liquidExpanded.set(!liquidExpanded())"
                      (onScheduleClick)="openLiquidSchedule()"
                    />
                    <app-loan-offer-card
                      [offer]="LOAN_OFFER_DATA_VARIANTS['illiquid2products']"
                      [selectedRate]="illiquidRate()"
                      [isExpanded]="illiquidExpanded()"
                      [infoContent]="INFO_ILLIQUID"
                      [loanMonths]="loanMonths()"
                      (rateChange)="illiquidRate.set($event)"
                      (toggleExpand)="illiquidExpanded.set(!illiquidExpanded())"
                      (onScheduleClick)="openIlliquid2Schedule()"
                    />
                  } @else {
                    <app-loan-offer-card
                      [offer]="LOAN_OFFER_DATA_VARIANTS['illiquidFunds']"
                      [selectedRate]="illiquidRate()"
                      [isExpanded]="illiquidExpanded()"
                      [infoContent]="INFO_ILLIQUID"
                      [loanMonths]="loanMonths()"
                      (rateChange)="illiquidRate.set($event)"
                      (toggleExpand)="illiquidExpanded.set(!illiquidExpanded())"
                      (onScheduleClick)="openSingleSchedule()"
                    />
                  }
                </div>
                <div class="flex flex-col items-center gap-4 gap-y-6">
                  <app-summary-value-card label="החזר משוער חודשי:" [value]="totalMonthly()" />
                  <app-action-buttons
                    primaryLabel="להמשיך עם הצעה זו"
                    (onPrimaryClick)="viewMode.set('bank-details')"
                    primaryMinWidth="200px"
                  />
                  <div class="flex flex-wrap items-center justify-center gap-4">
                    <app-button variant="link" (clicked)="viewMode.set('preferences-chat')">
                      הצעה נוספת לפי העדפות ←
                    </app-button>
                    <app-button variant="link" (clicked)="viewMode.set('self-product')">
                      אני אעשה בעצמי ←
                    </app-button>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      }

      <!-- Modals -->
      <app-open-finance-connect-modal
        [isOpen]="openFinanceModalOpen()"
        (onClose)="openFinanceModalOpen.set(false)"
        (onFinish)="handleOpenFinanceFinish()"
      />
      <app-terms-of-use-popup
        [isOpen]="termsPopupOpen()"
        (onClose)="termsPopupOpen.set(false)"
        (onConfirm)="termsPopupOpen.set(false)"
      />
      <app-amortization-schedule-popup
        [isOpen]="schedulePopup().open"
        (onClose)="closeSchedulePopup()"
        [loanAmount]="schedulePopup().loanAmount"
        [monthlyPayment]="schedulePopup().monthly"
        [annualRatePercent]="schedulePopup().rate"
        [months]="schedulePopup().months"
        [graceMonths]="2"
        [products]="schedulePopup().products ?? []"
      />
      <app-exit-process-warning-modal
        [isOpen]="exitWarningOpen()"
        (onClose)="exitWarningOpen.set(false)"
        (onConfirm)="router.navigate(['/']); exitWarningOpen.set(false)"
      />
    </main>
  `,
})
export class LoanSimulatorComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);

  readonly router = inject(Router);
  readonly DECLARATIONS_CONTENT = DECLARATIONS_CONTENT;
  readonly INFO_LIQUID = INFO_LIQUID;
  readonly INFO_ILLIQUID = INFO_ILLIQUID;
  readonly LOAN_OFFER_DATA_VARIANTS = LOAN_OFFER_DATA_VARIANTS;
  readonly window = window;

  noAccountsPrimaryButton = {
    label: 'חזרה לעמוד הבית',
    onClick: () => this.router.navigate(['/']),
  };

  scenario = signal<Scenario>('multi-accounts');
  step = signal<1 | 2 | 3>(1);
  loanAmount = signal(50000);
  loanMonths = signal(14);
  liquidRate = signal<'prime' | 'fixed'>('fixed');
  illiquidRate = signal<'prime' | 'fixed'>('prime');
  liquidExpanded = signal(false);
  illiquidExpanded = signal(false);
  viewMode = signal<ViewMode>('offers');
  selectedProductIds = signal<string[]>([]);
  selfConditions = signal<ProductConditions[]>([]);
  showOpeningScreen = signal(true);
  showLoader = signal(false);
  openFinanceModalOpen = signal(false);
  termsPopupOpen = signal(false);
  exitWarningOpen = signal(false);
  effectiveMonthlyPayment = signal(0);
  private loaderTimeout: ReturnType<typeof setTimeout> | null = null;

  schedulePopup = signal<{
    open: boolean;
    loanAmount: number;
    monthly: number;
    rate: number;
    months: number;
    products?: ScheduleProduct[];
  }>({ open: false, loanAmount: 0, monthly: 0, rate: 2.8, months: 17 });

  displayProducts = computed(() =>
    this.scenario() === 'multi-accounts' ? MOCK_MULTI_PRODUCTS : MOCK_SINGLE_PRODUCTS
  );

  filteredProductsForOffer = computed(() =>
    this.displayProducts().filter((p) => this.selectedProductIds().includes(p.id))
  );

  displayLoanAmount = computed(() => {
    const v = this.viewMode();
    if (
      ['bank-details', 'offer-details', 'documents', 'completion', 'open-banking-intro'].includes(v) &&
      this.selfConditions().length > 0
    ) {
      return this.selfConditions().reduce((s, c) => s + c.loanAmount, 0);
    }
    return this.loanAmount();
  });

  totalMonthly = computed(() => {
    const s = this.scenario();
    const lr = this.liquidRate();
    const ir = this.illiquidRate();
    if (s === 'multi-accounts') {
      return (
        (lr === 'prime' ? LOAN_OFFER_DATA_VARIANTS['liquid'].prime.monthly : LOAN_OFFER_DATA_VARIANTS['liquid'].fixed.monthly) +
        (ir === 'prime' ? LOAN_OFFER_DATA_VARIANTS['illiquid2products'].prime.monthly : LOAN_OFFER_DATA_VARIANTS['illiquid2products'].fixed.monthly)
      );
    }
    return ir === 'prime'
      ? LOAN_OFFER_DATA_VARIANTS['illiquidFunds'].prime.monthly
      : LOAN_OFFER_DATA_VARIANTS['illiquidFunds'].fixed.monthly;
  });

  showNoAccountsError = computed(
    () => !this.showOpeningScreen() && !this.showLoader() && this.scenario() === 'no-accounts'
  );
  showSystemErrorModal = computed(
    () => !this.showOpeningScreen() && !this.showLoader() && this.scenario() === 'system-error'
  );
  isInProcess = computed(
    () => !this.showOpeningScreen() && !this.showLoader() && this.viewMode() !== 'completion'
  );

  progressStages = computed((): ProgressStage[] => {
    const vm = this.viewMode();
    const st = this.step();
    let idx = 0;
    if (vm === 'documents') idx = 3;
    else if (vm === 'open-banking-intro' || vm === 'bank-details') idx = 2;
    else if (st === 1 || vm === 'preferences-chat') idx = 0;
    else if (st === 2 || vm === 'self-product' || (st === 3 && (vm === 'offers' || vm === 'offer-details'))) idx = 1;
    else idx = 2;
    return PROGRESS_STAGES.map((title, i) => ({
      title,
      status: i < idx ? 'complete' : i === idx ? 'current' : 'pending',
    }));
  });

  constructor() {
    effect(() => {
      if (!this.showLoader()) return;
      if (this.loaderTimeout) clearTimeout(this.loaderTimeout);
      this.loaderTimeout = setTimeout(() => this.showLoader.set(false), 1800);
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const s = params['scenario'];
      if (['no-accounts', 'system-error', 'single-account', 'multi-accounts'].includes(s)) {
        this.scenario.set(s as Scenario);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.loaderTimeout) clearTimeout(this.loaderTimeout);
  }

  @HostListener('window:beforeunload', ['$event'])
  onBeforeUnload(e: BeforeUnloadEvent): void {
    if (this.isInProcess()) e.preventDefault();
  }

  handleStartFromOpeningScreen(): void {
    this.showOpeningScreen.set(false);
    this.showLoader.set(true);
  }

  setStep(n: 1 | 2 | 3): void {
    this.step.set(n);
  }

  formatCurrency(v: number): string {
    return new Intl.NumberFormat('he-IL').format(v) + ' ₪';
  }

  computeSelfFlowMonthly(): number {
    const conds = this.selfConditions();
    if (conds.length === 0) return this.totalMonthly();
    const rate = 0.031;
    const r = rate / 12;
    const n = this.loanMonths();
    return conds.reduce((s, c) => {
      const pmt = (c.loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return s + pmt;
    }, 0);
  }

  handleSelfConfigureContinue(e: { selectedIds: string[]; conditions: ProductConditions[] }): void {
    this.selectedProductIds.set(e.selectedIds);
    this.selfConditions.set(e.conditions);
    this.viewMode.set('offer-details');
  }

  handleBankSubmit(): void {
    this.effectiveMonthlyPayment.set(
      this.selfConditions().length > 0 ? this.computeSelfFlowMonthly() : this.totalMonthly()
    );
    this.viewMode.set('open-banking-intro');
  }

  handleAnotherLoan(): void {
    this.step.set(1);
    this.viewMode.set('offers');
  }

  handleStepClick(index: number): void {
    if (index === 0) {
      this.step.set(1);
      this.viewMode.set('preferences-chat');
    } else if (index === 1) {
      this.step.set(3);
      this.viewMode.set('offers');
    } else if (index === 2) {
      this.viewMode.set('bank-details');
    } else if (index === 3) {
      this.viewMode.set('documents');
    } else if (index === 4) {
      this.viewMode.set('completion');
    }
  }

  openSchedulePopup(e: { amount: number; monthly: number; rate: number; products?: ScheduleProduct[] }): void {
    this.schedulePopup.set({
      open: true,
      loanAmount: e.amount,
      monthly: e.monthly,
      rate: e.rate,
      months: this.loanMonths(),
      products: e.products,
    });
  }

  closeSchedulePopup(): void {
    this.schedulePopup.update((p) => ({ ...p, open: false }));
  }

  openLiquidSchedule(): void {
    const offer = LOAN_OFFER_DATA_VARIANTS['liquid'];
    const lr = this.liquidRate();
    const products: ScheduleProduct[] = offer.productBreakdown.map((p, i) => ({
      id: `liquid-${i}`,
      name: p.productType,
      loanAmount: p.amount,
      annualRatePercent: lr === 'prime' ? 3.3 : 3,
      months: this.loanMonths(),
      graceMonths: 2,
      loanType: 'שפיצר',
    }));
    this.openSchedulePopup({
      amount: offer.loanAmount,
      monthly: lr === 'prime' ? offer.prime.monthly : offer.fixed.monthly,
      rate: lr === 'prime' ? 3.3 : 3,
      products,
    });
  }

  openIlliquid2Schedule(): void {
    const offer = LOAN_OFFER_DATA_VARIANTS['illiquid2products'];
    const ir = this.illiquidRate();
    const products: ScheduleProduct[] = offer.productBreakdown.map((p, i) => ({
      id: `illiquid-${i}`,
      name: p.productType,
      loanAmount: p.amount,
      annualRatePercent: ir === 'prime' ? 3.3 : 3.1,
      months: this.loanMonths(),
      graceMonths: 2,
      loanType: 'שפיצר',
    }));
    this.openSchedulePopup({
      amount: offer.loanAmount,
      monthly: ir === 'prime' ? offer.prime.monthly : offer.fixed.monthly,
      rate: ir === 'prime' ? 3.3 : 3.1,
      products,
    });
  }

  openSingleSchedule(): void {
    const offer = LOAN_OFFER_DATA_VARIANTS['illiquidFunds'];
    const ir = this.illiquidRate();
    const products: ScheduleProduct[] = offer.productBreakdown.map((p, i) => ({
      id: `single-${i}`,
      name: p.productType,
      loanAmount: p.amount,
      annualRatePercent: ir === 'prime' ? 3.3 : 3.1,
      months: this.loanMonths(),
      graceMonths: 2,
      loanType: 'שפיצר',
    }));
    this.openSchedulePopup({
      amount: offer.loanAmount,
      monthly: ir === 'prime' ? offer.prime.monthly : offer.fixed.monthly,
      rate: ir === 'prime' ? 3.3 : 3.1,
      products,
    });
  }

  openCompletionSchedule(): void {
    this.openSchedulePopup({
      amount: this.displayLoanAmount(),
      monthly: this.effectiveMonthlyPayment() || this.totalMonthly(),
      rate: 3.1,
    });
  }

  handleOpenFinanceFinish(): void {
    this.openFinanceModalOpen.set(false);
    this.viewMode.set('documents');
  }
}
