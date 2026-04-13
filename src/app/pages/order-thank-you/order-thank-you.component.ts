import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-order-thank-you',
  templateUrl: './order-thank-you.component.html',
  styleUrls: ['./order-thank-you.component.css'],
})
export class OrderThankYouComponent implements OnInit {
  customerName = 'Client';
  orderRef = 'CMD-0000';
  total = 0;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    const params = this.route.snapshot.queryParamMap;
    this.customerName = params.get('name') || 'Client';
    this.orderRef = params.get('ref') || 'CMD-0000';
    this.total = Number(params.get('total') || 0);
  }

  goToStore(): void {
    this.router.navigate(['/store']);
  }
}

