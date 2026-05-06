import { Component } from '@angular/core';

@Component({
  selector: 'app-migdal-logo',
  standalone: true,
  template: `
    <div class="relative h-[43.176px] w-[122.93px] shrink-0">
      <img
        src="assets/images/logo.svg"
        alt="מגדל"
        class="h-full w-full object-contain"
      />
    </div>
  `,
})
export class MigdalLogoComponent {}
