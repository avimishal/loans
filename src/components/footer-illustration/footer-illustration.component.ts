import { Component } from '@angular/core';

@Component({
  selector: 'app-footer-illustration',
  standalone: true,
  template: `
    <div class="relative h-[364px] w-[302px]">
      <img
        src="assets/images/background-illustration.svg"
        alt="איור מחסן עם מדפים ומלגזה"
        class="h-full w-full object-contain"
      />
    </div>
  `,
})
export class FooterIllustrationComponent {}
