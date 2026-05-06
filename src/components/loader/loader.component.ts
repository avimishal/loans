import { Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-loader',
  standalone: true,
  template: `<div #container [class]="className" [style.width.px]="width" [style.height.px]="height"></div>`,
})
export class LoaderComponent implements OnInit, OnDestroy {
  @ViewChild('container', { static: true }) container!: ElementRef<HTMLDivElement>;
  @Input() className = '';
  @Input() width = 68;
  @Input() height = 310;

  private animation: { destroy: () => void } | null = null;

  ngOnInit(): void {
    import('lottie-web').then((lottieModule) => {
      const lottie = (lottieModule as { default: { loadAnimation: (opts: object) => { destroy: () => void } } }).default;
      this.animation = lottie.loadAnimation({
        container: this.container.nativeElement,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: 'assets/images/Loader.json',
      });
    });
  }

  ngOnDestroy(): void {
    this.animation?.destroy();
  }
}
