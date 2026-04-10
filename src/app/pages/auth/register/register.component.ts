import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent implements AfterViewInit, OnDestroy {
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  confirmPassword = '';
  acceptTerms = false;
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
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Les mots de passe ne correspondent pas.';
      return;
    }
    if (this.password.length < 8) {
      this.errorMessage = 'Le mot de passe doit contenir au moins 8 caractères.';
      return;
    }
    if (!this.acceptTerms) {
      this.errorMessage = 'Veuillez accepter les conditions générales pour continuer.';
      return;
    }
  }
}
