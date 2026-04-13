import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

type OrderItem = {
  label: string;
  amount: number;
};

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css'],
})
export class CheckoutComponent implements AfterViewInit, OnDestroy {
  private static readonly emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  submitAttempted = false;

  fullName = '';
  email = '';
  phone = '';
  address = '';
  city = '';
  postalCode = '';
  country = 'Tunisie';
  notes = '';
  createAccount = false;
  acceptTerms = false;
  paymentMethod: 'bank' | 'cheque' | 'cod' = 'bank';

  readonly orderItems: OrderItem[] = [
    { label: 'MacBook Pro 14"', amount: 1250 },
    { label: 'Casque audio premium', amount: 760 },
  ];
  readonly shippingCost = 0;

  get subTotal(): number {
    return this.orderItems.reduce((total, item) => total + item.amount, 0);
  }

  get total(): number {
    return this.subTotal + this.shippingCost;
  }

  get emailInvalid(): boolean {
    if (!this.submitAttempted) {
      return false;
    }
    const e = this.email.trim();
    if (!e) {
      return true;
    }
    return !CheckoutComponent.emailPattern.test(e);
  }

  get emailErrorText(): string {
    if (!this.submitAttempted) {
      return '';
    }
    if (!this.email.trim()) {
      return 'Indiquez votre adresse e-mail.';
    }
    if (!CheckoutComponent.emailPattern.test(this.email.trim())) {
      return 'Vérifiez le format de l’adresse e-mail (ex. nom@domaine.tn).';
    }
    return '';
  }

  get formErrorMessage(): string {
    if (!this.submitAttempted || !this.acceptTerms) {
      return '';
    }
    const issues: string[] = [];
    if (!this.fullName.trim()) {
      issues.push('le nom complet');
    }
    if (!this.email.trim()) {
      issues.push('l’adresse e-mail');
    } else if (!CheckoutComponent.emailPattern.test(this.email.trim())) {
      issues.push('une adresse e-mail valide');
    }
    if (!this.address.trim()) {
      issues.push('l’adresse');
    }
    if (issues.length === 0) {
      return '';
    }
    return `Veuillez compléter : ${issues.join(', ')}.`;
  }

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly router: Router,
  ) {}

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

  placeOrder(): void {
    this.submitAttempted = true;
    if (!this.acceptTerms) {
      return;
    }
    if (!this.fullName.trim() || !this.email.trim() || !this.address.trim()) {
      return;
    }
    if (!CheckoutComponent.emailPattern.test(this.email.trim())) {
      return;
    }
    const orderRef = `CMD-${Math.floor(1000 + Math.random() * 9000)}`;
    this.router.navigate(['/order-thank-you'], {
      queryParams: {
        name: this.fullName || 'Client',
        ref: orderRef,
        total: this.total,
      },
    });
  }
}
