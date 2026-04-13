import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { AUCTION_PRODUCTS } from '../../data/auction-products';

@Component({
  selector: 'app-store',
  templateUrl: './store.component.html',
  styleUrls: ['./store.component.css'],
})
export class StoreComponent implements AfterViewInit, OnDestroy {
  readonly products = AUCTION_PRODUCTS;

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      const w = window as Window & {
        initElectroStorePage?: (root: HTMLElement) => void;
      };
      w.initElectroStorePage?.(this.host.nativeElement);
    }, 0);
  }

  ngOnDestroy(): void {
    const w = window as Window & {
      destroyElectroStorePage?: (root: HTMLElement) => void;
    };
    w.destroyElectroStorePage?.(this.host.nativeElement);
  }
}
