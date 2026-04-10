import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css'],
})
export class CheckoutComponent implements AfterViewInit, OnDestroy {
  constructor(private readonly host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      const w = window as Window & {
        initElectroCheckoutPage?: (root: HTMLElement) => void;
      };
      w.initElectroCheckoutPage?.(this.host.nativeElement);
    }, 0);
  }

  ngOnDestroy(): void {
    const w = window as Window & {
      destroyElectroCheckoutPage?: (root: HTMLElement) => void;
    };
    w.destroyElectroCheckoutPage?.(this.host.nativeElement);
  }
}
