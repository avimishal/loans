import { Component, OnInit, signal, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../../components/header/header.component';
import { ExitProcessWarningModalComponent } from '../../../components/exit-process-warning-modal/exit-process-warning-modal.component';
import { ProgressBarComponent, ProgressStage } from '../../../components/progress-bar/progress-bar.component';
import { ChatMessageComponent } from '../../../components/chat-message/chat-message.component';
import { FundSelectionCardComponent, Fund } from '../../../components/fund-selection-card/fund-selection-card.component';
import { WithdrawalOptionsCardComponent } from '../../../components/withdrawal-options-card/withdrawal-options-card.component';
import { ButtonComponent } from '../../../components/button/button.component';
import { FooterIllustrationComponent } from '../../../components/footer-illustration/footer-illustration.component';
import { DeclarationsPopupComponent } from '../../../components/declarations-popup/declarations-popup.component';

const INITIAL_PROGRESS: ProgressStage[] = [
  { title: 'פרטי הבקשה', status: 'current' },
  { title: 'פרטי המשיכה', status: 'pending' },
  { title: 'חשבון בנק', status: 'pending' },
  { title: 'הצהרות', status: 'pending' },
];

type KeshetFundScenario = 'no-loan' | 'one-loan' | 'two-loans';

const WITHDRAWAL_OPTIONS = [
  { id: 'partial', text: 'למשוך סכום של  10,000₪ ללא צורך בקיזוז הלוואה' },
  { id: 'full', text: 'לפרוע את כל הצבירה  כולל החזר של ההלוואה הקיימת' },
];

const FUNDS_BY_SCENARIO: Record<KeshetFundScenario, Fund[]> = {
  'no-loan': [
    { id: '321654', name: 'קופה 321654 – סה״כ צבירה 180,000₪', amount: '180,000', hasInfo: true },
    { id: '887799', name: 'קופה 887799 – סה״כ צבירה 5,000₪', amount: '5,000', hasInfo: false },
  ],
  'one-loan': [
    { id: '123456', name: 'קופה 123456', amount: '15,000', hasExistingLoan: true },
    { id: '321654', name: 'קופה 321654', amount: '180,000', hasInfo: true },
    { id: '887799', name: 'קופה 887799', amount: '5,000', hasInfo: false },
  ],
  'two-loans': [
    { id: '123456', name: 'קופה 123456', amount: '15,000', hasExistingLoan: true },
    { id: '321654', name: 'קופה 321654', amount: '180,000', hasInfo: true, hasExistingLoan: true },
    { id: '887799', name: 'קופה 887799', amount: '5,000', hasInfo: false },
  ],
};

@Component({
  selector: 'app-keshet-redemption',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ExitProcessWarningModalComponent,
    ProgressBarComponent,
    ChatMessageComponent,
    FundSelectionCardComponent,
    WithdrawalOptionsCardComponent,
    ButtonComponent,
    FooterIllustrationComponent,
    DeclarationsPopupComponent,
  ],
  template: `
    <main dir="rtl" class="relative flex min-h-screen w-full flex-col bg-white">
      <div class="pointer-events-none absolute bottom-0 left-[-20px] z-0 hidden md:block">
        <app-footer-illustration></app-footer-illustration>
      </div>
      <div class="sticky top-0 z-20 shrink-0 bg-white">
        <app-header [showExitButton]="true" (onExitClick)="exitWarningOpen.set(true)"></app-header>
      </div>
      <div class="relative z-10 mt-4 flex w-full justify-center px-4 md:px-[54px]">
        <div class="flex w-full max-w-[1812px] items-start justify-between gap-4 md:gap-[60px]">
          <div class="hidden shrink-0 md:flex">
            <app-progress-bar [stages]="progressStages()"></app-progress-bar>
          </div>
          <div class="flex flex-1 flex-col items-center">
            <div class="mb-4 md:mb-6 flex w-full max-w-[948px] items-center justify-center">
              <h1 class="text-center text-2xl md:text-[36px] leading-[1.3] text-[#040043]">
                <span class="font-bold">פדיון</span> קשת
              </h1>
            </div>
            <div class="flex h-[calc(100vh-120px)] md:h-[862px] w-full max-w-[343px] md:max-w-[948px] flex-col rounded-none md:rounded-[16px] bg-white shadow-none md:shadow-[0px_0px_10px_0px_rgba(0,0,0,0.08)]">
              <div
                #chatContainer
                class="flex flex-1 flex-col items-stretch gap-6 overflow-auto px-4 md:px-6 pt-4 md:pt-6 scroll-smooth"
              >
                @if (showFirstMessage()) {
                  <div class="animate-fade-in">
                    <app-chat-message type="system" message="שלום ישראל !
אני כאן כדי לעזור לך למשוך כספים מקופת פדיון קשת שלך.
אשמח לעזור לך בכל שלב בתהליך."></app-chat-message>
                  </div>
                }
                @if (showSummary()) {
                  <div class="animate-fade-in flex justify-center">
                    <img src="assets/images/Summary and comment.png" alt="Summary" class="w-full max-w-[343px] md:max-w-[900px] h-auto" />
                  </div>
                }
                @if (showSecondMessage()) {
                  <div class="animate-fade-in">
                    <app-chat-message type="system" message="האם עדיין תרצה למשוך את כספי הקופה?"></app-chat-message>
                  </div>
                }
                @if (userChoice()) {
                  <div class="animate-fade-in">
                    <app-chat-message type="user" [message]="userChoice()!" (onEdit)="onEditUserChoice()"></app-chat-message>
                  </div>
                }
                @if (showFollowUpMessage()) {
                  <div class="animate-fade-in">
                    <app-chat-message type="system" message="בכל בקשה ניתן למשוך כספים מקופה אחת בלבד.
אל תדאג, בסוף התהליך הדיגיטלי נאפשר לך לבחור קופה נוספת למשיכה"></app-chat-message>
                  </div>
                }
                @if (showFundSelection()) {
                  <div class="animate-fade-in w-full">
                    <app-fund-selection-card
                      [funds]="funds"
                      [hasExistingLoans]="hasExistingLoansOnFunds"
                      (onConfirm)="handleFundConfirm($event)"
                    ></app-fund-selection-card>
                  </div>
                }
                @if (selectedFund()) {
                  <div class="animate-fade-in">
                    <app-chat-message
                      type="user"
                      [message]="'קופה ' + selectedFund() + ' סה״כ צבירה ' + (getFundAmount(selectedFund()!) ?? '') + '₪'"
                      (onEdit)="handleEditFund()"
                    ></app-chat-message>
                  </div>
                }
                @if (showWithdrawalOptions()) {
                  <div class="animate-fade-in w-full">
                    <app-withdrawal-options-card [options]="withdrawalOptions" (onConfirm)="handleWithdrawalConfirm($event)"></app-withdrawal-options-card>
                  </div>
                }
                @if (selectedWithdrawalOption()) {
                  <div class="animate-fade-in">
                    <app-chat-message type="user" [message]="getWithdrawalOptionText(selectedWithdrawalOption()!)" (onEdit)="handleEditWithdrawalOption()"></app-chat-message>
                  </div>
                }
                @if (showCompletionMessage()) {
                  <div class="animate-fade-in">
                    <app-chat-message type="system" message="מצוין, כדי שנוכל זה לאשר את הבקשה וסיימנו
הבקשה תתבצע תוך 14 ימי עסקים בהתאם לקפורט בהצהרות"></app-chat-message>
                  </div>
                }
                @if (declarationsApproved()) {
                  <div class="animate-fade-in">
                    <app-chat-message type="user" message="קראתי ואישרתי את ההצהרות" (onEdit)="onEditDeclarations()"></app-chat-message>
                  </div>
                }
              </div>
              @if (showDeclarationButton()) {
                <div class="flex w-full items-center justify-center px-4 md:px-6 py-4 md:py-6 animate-fade-in">
                  <app-button variant="primary" (clicked)="handleOpenDeclarations()">לעיון ואישור ההצהרות</app-button>
                </div>
              }
              @if (showButtons() && !userChoice()) {
                <div class="flex w-full flex-col md:flex-row items-center justify-center gap-3 md:gap-4 px-4 md:px-6 py-4 md:py-6 animate-fade-in">
                  <app-button variant="primary" (clicked)="handleUserChoice('רוצה למשוך')">רוצה למשוך</app-button>
                  <app-button variant="secondary" (clicked)="handleUserChoice('אמשיך לחסוך')">אמשיך לחסוך</app-button>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
      @if (declarationsPopupType() === 'privacy') {
        <app-declarations-popup
          type="privacy"
          [isOpen]="true"
          (onClose)="handleCloseDeclarationsPopup()"
          (onApprove)="handlePrivacyApprove()"
          (onBack)="handleCloseDeclarationsPopup()"
          [showBackButton]="false"
        ></app-declarations-popup>
      }
      @if (declarationsPopupType() === 'full') {
        <app-declarations-popup
          type="full"
          [isOpen]="true"
          (onClose)="handleCloseDeclarationsPopup()"
          (onApprove)="handleFullDeclarationsApprove()"
        ></app-declarations-popup>
      }
      <app-exit-process-warning-modal
        [isOpen]="exitWarningOpen()"
        (onClose)="exitWarningOpen.set(false)"
        (onConfirm)="router.navigate(['/']); exitWarningOpen.set(false)"
      ></app-exit-process-warning-modal>
    </main>
  `,
})
export class KeshetRedemptionComponent implements OnInit {
  @ViewChild('chatContainer') chatContainer!: ElementRef<HTMLDivElement>;

  fundScenario = signal<KeshetFundScenario>('no-loan');
  userChoice = signal<string | null>(null);
  showFirstMessage = signal(false);
  showSummary = signal(false);
  showSecondMessage = signal(false);
  showButtons = signal(false);
  showFollowUpMessage = signal(false);
  showFundSelection = signal(false);
  selectedFund = signal<string | null>(null);
  showWithdrawalOptions = signal(false);
  selectedWithdrawalOption = signal<string | null>(null);
  showCompletionMessage = signal(false);
  showDeclarationButton = signal(false);
  declarationsPopupType = signal<'privacy' | 'full' | null>(null);
  declarationsApproved = signal(false);
  exitWarningOpen = signal(false);
  progressStages = signal<ProgressStage[]>(INITIAL_PROGRESS);

  withdrawalOptions = WITHDRAWAL_OPTIONS;

  constructor(
    private route: ActivatedRoute,
    public router: Router
  ) {}

  get funds(): Fund[] {
    return FUNDS_BY_SCENARIO[this.fundScenario()];
  }
  get hasExistingLoansOnFunds(): boolean {
    return this.fundScenario() === 'one-loan' || this.fundScenario() === 'two-loans';
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const s = params['fundScenario'];
      if (s === 'one-loan' || s === 'two-loans') this.fundScenario.set(s);
      else this.fundScenario.set('no-loan');
    });
    setTimeout(() => this.showFirstMessage.set(true), 0);
    setTimeout(() => this.showSummary.set(true), 1000);
    setTimeout(() => this.showSecondMessage.set(true), 2000);
    setTimeout(() => this.showButtons.set(true), 3000);
  }

  private scrollChat(): void {
    setTimeout(() => {
      const el = this.chatContainer?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    }, 100);
  }

  resetFlow(): void {
    this.userChoice.set(null);
    this.showFirstMessage.set(true);
    this.showSummary.set(true);
    this.showSecondMessage.set(true);
    this.showButtons.set(true);
    this.showFollowUpMessage.set(false);
    this.showFundSelection.set(false);
    this.selectedFund.set(null);
    this.showWithdrawalOptions.set(false);
    this.selectedWithdrawalOption.set(null);
    this.showCompletionMessage.set(false);
    this.showDeclarationButton.set(false);
    this.declarationsApproved.set(false);
    this.declarationsPopupType.set(null);
    this.progressStages.set(INITIAL_PROGRESS);
  }

  handleUserChoice(choice: string): void {
    this.userChoice.set(choice);
    this.showButtons.set(false);
    this.scrollChat();
    if (choice === 'רוצה למשוך') {
      setTimeout(() => {
        this.showFollowUpMessage.set(true);
        this.scrollChat();
        setTimeout(() => {
          this.showFundSelection.set(true);
          this.progressStages.set([
            { title: 'פרטי הבקשה', status: 'complete' },
            { title: 'פרטי המשיכה', status: 'current' },
            { title: 'חשבון בנק', status: 'pending' },
            { title: 'הצהרות', status: 'pending' },
          ]);
          this.scrollChat();
        }, 1000);
      }, 1000);
    }
  }

  onEditUserChoice(): void {
    this.userChoice.set(null);
    this.showButtons.set(true);
    this.showFollowUpMessage.set(false);
    this.showFundSelection.set(false);
    this.selectedFund.set(null);
    this.showWithdrawalOptions.set(false);
    this.selectedWithdrawalOption.set(null);
    this.showCompletionMessage.set(false);
    this.showDeclarationButton.set(false);
    this.progressStages.set(INITIAL_PROGRESS);
  }

  handleFundConfirm(fundId: string): void {
    this.selectedFund.set(fundId);
    this.showFundSelection.set(false);
    this.scrollChat();
    setTimeout(() => {
      this.showWithdrawalOptions.set(true);
      this.scrollChat();
    }, 1000);
  }

  handleEditFund(): void {
    this.selectedFund.set(null);
    this.showFundSelection.set(true);
    this.showWithdrawalOptions.set(false);
    this.selectedWithdrawalOption.set(null);
    this.showCompletionMessage.set(false);
    this.showDeclarationButton.set(false);
  }

  handleWithdrawalConfirm(optionId: string): void {
    this.selectedWithdrawalOption.set(optionId);
    this.showWithdrawalOptions.set(false);
    this.scrollChat();
    setTimeout(() => {
      this.showCompletionMessage.set(true);
      this.scrollChat();
      setTimeout(() => {
        this.showDeclarationButton.set(true);
        this.progressStages.set([
          { title: 'פרטי הבקשה', status: 'complete' },
          { title: 'פרטי המשיכה', status: 'complete' },
          { title: 'חשבון בנק', status: 'complete' },
          { title: 'הצהרות', status: 'current' },
        ]);
        this.scrollChat();
      }, 1000);
    }, 1000);
  }

  handleEditWithdrawalOption(): void {
    this.selectedWithdrawalOption.set(null);
    this.showWithdrawalOptions.set(true);
    this.showCompletionMessage.set(false);
    this.showDeclarationButton.set(false);
  }

  handleOpenDeclarations(): void {
    this.declarationsPopupType.set('privacy');
  }
  handlePrivacyApprove(): void {
    this.declarationsPopupType.set('full');
  }
  handleFullDeclarationsApprove(): void {
    this.declarationsPopupType.set(null);
    this.declarationsApproved.set(true);
    this.scrollChat();
  }
  handleCloseDeclarationsPopup(): void {
    this.declarationsPopupType.set(null);
  }
  onEditDeclarations(): void {
    this.declarationsApproved.set(false);
    this.declarationsPopupType.set('privacy');
  }

  getFundAmount(fundId: string): string | undefined {
    return this.funds.find((f) => f.id === fundId)?.amount;
  }
  getWithdrawalOptionText(optionId: string): string {
    return WITHDRAWAL_OPTIONS.find((o) => o.id === optionId)?.text ?? '';
  }
}
