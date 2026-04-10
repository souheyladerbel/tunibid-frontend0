import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  constructor(private readonly host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      const w = window as Window & { initElectroHomePage?: () => void };
      w.initElectroHomePage?.();
    }, 0);
  }

  ngOnDestroy(): void {
    const $ = (window as Window & { jQuery?: any }).jQuery;
    if (!$) {
      return;
    }
    const root = this.host.nativeElement;
    $(root)
      .find('.products-slick.slick-initialized, .products-widget-slick.slick-initialized')
      .each((_i: number, el: HTMLElement) => {
        $(el).slick('unslick');
      });
    $(root).find('.menu-toggle > a').off('click.electroHome');
    $(root).find('.cart-dropdown').off('click.electroHome');
  }
}
