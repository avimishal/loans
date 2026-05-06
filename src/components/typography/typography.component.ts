import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type Variant = 'h1' | 'h2' | 'h3' | 'body-lg' | 'body-md' | 'body-sm' | 'caption';

@Component({
  selector: 'app-typography',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="classNames">
      <ng-content></ng-content>
    </div>
  `,
})
export class TypographyComponent {
  @Input() variant: Variant = 'body-md';
  @Input() className = '';

  private styles: Record<Variant, string> = {
    h1: 'text-[48px] font-black leading-[1.1]',
    h2: 'text-[36px] font-bold leading-[1.2]',
    h3: 'text-[28px] font-bold leading-[1.3]',
    'body-lg': 'text-[20px] font-normal leading-[1.6]',
    'body-md': 'text-[18px] font-normal leading-[1.6]',
    'body-sm': 'text-[16px] font-light leading-[1.6]',
    caption: 'text-[14px] font-light leading-[1.4]',
  };

  get classNames(): string {
    return `font-migdal ${this.styles[this.variant]} ${this.className}`.trim();
  }
}
