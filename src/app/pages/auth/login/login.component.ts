import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements AfterViewInit, OnDestroy {
  email = '';
  password = '';
  remember = false;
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
    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Veuillez renseigner votre e-mail et votre mot de passe.';
      return;
    }
  }
}
