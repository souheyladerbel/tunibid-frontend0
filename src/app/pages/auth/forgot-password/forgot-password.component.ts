import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css'],
})
export class ForgotPasswordComponent implements AfterViewInit, OnDestroy {
  email = '';
  sent = false;
  errorMessage = '';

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

  onSubmit(): void {
    this.errorMessage = '';
    if (!this.email.trim()) {
      this.errorMessage = 'Veuillez saisir votre adresse e-mail.';
      return;
    }
    this.sent = true;
  }
}
