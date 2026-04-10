import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'],
})
export class ProductComponent implements AfterViewInit, OnDestroy {
  constructor(private readonly host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    // Defer past first layout so Bootstrap columns have width (Slick fade needs it).
    setTimeout(() => {
      const w = window as Window & {
        initElectroProductPage?: (root: HTMLElement) => void;
      };
      w.initElectroProductPage?.(this.host.nativeElement);
    }, 50);
  }

  ngOnDestroy(): void {
    const w = window as Window & {
      destroyElectroProductPage?: (root: HTMLElement) => void;
    };
    w.destroyElectroProductPage?.(this.host.nativeElement);
  }
}
