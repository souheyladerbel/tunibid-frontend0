import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { AUCTION_PRODUCTS, AuctionOffer, AuctionProduct } from '../../data/auction-products';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'],
})
export class ProductComponent implements AfterViewInit, OnDestroy {
  product: AuctionProduct | null = null;
  selectedImage = '';
  auctionStartDate = new Date();
  auctionEndDate = new Date();
  currentBid = 0;
  bidAmount = 0;
  maxBidAmount = 0;
  showAllOffers = false;
  showConfirmModal = false;
  confirmValue = 0;
  confirmMode: 'offer' | 'max' = 'offer';
  countdownText = '';
  offers: AuctionOffer[] = [];
  quickAmounts: number[] = [];
  selectedQuickAmount: number | null = null;

  private countdownTimerId: ReturnType<typeof setInterval> | null = null;
  private routeSub: Subscription | null = null;

  constructor(
    private readonly route: ActivatedRoute,
  ) {}

  ngAfterViewInit(): void {
    this.routeSub = this.route.paramMap.subscribe((params: ParamMap) => {
      this.loadProductFromRoute(params);
    });
    this.startCountdown();
  }

  ngOnDestroy(): void {
    if (this.countdownTimerId) {
      clearInterval(this.countdownTimerId);
      this.countdownTimerId = null;
    }
    this.routeSub?.unsubscribe();
    this.routeSub = null;

  }

  get gallery(): string[] {
    return this.product?.gallery ?? [];
  }

  selectImage(image: string): void {
    this.selectedImage = image;
  }

  get totalOffers(): number {
    return this.offers.length;
  }

  get visibleOffers(): AuctionOffer[] {
    return this.showAllOffers ? this.offers : this.offers.slice(0, 3);
  }

  get interestedCount(): number {
    return 35;
  }

  get isReserveReached(): boolean {
    return this.currentBid >= (this.product?.reservePrice ?? 0);
  }

  selectQuickAmount(value: number): void {
    this.selectedQuickAmount = value;
    this.bidAmount = value;
  }

  onBidAmountChange(): void {
    this.selectedQuickAmount = this.quickAmounts.includes(this.bidAmount)
      ? this.bidAmount
      : null;
  }

  openConfirmOffer(): void {
    if (!this.isValidBid(this.bidAmount)) {
      return;
    }
    this.confirmMode = 'offer';
    this.confirmValue = this.bidAmount;
    this.showConfirmModal = true;
  }

  openConfirmMaxBid(): void {
    if (!this.isValidBid(this.maxBidAmount)) {
      return;
    }
    this.confirmMode = 'max';
    this.confirmValue = this.maxBidAmount;
    this.showConfirmModal = true;
  }

  closeConfirmModal(): void {
    this.showConfirmModal = false;
  }

  confirmBid(): void {
    const amount = this.confirmValue;
    this.currentBid = amount;
    this.offers.unshift({
      bidder: 'Vous',
      country: 'TN',
      quantity: 1,
      timeAgo: 'a l\'instant',
      amount,
    });
    this.bidAmount = amount + 10;
    this.maxBidAmount = 0;
    this.selectedQuickAmount = null;
    this.showConfirmModal = false;
  }

  toggleOffers(): void {
    this.showAllOffers = !this.showAllOffers;
  }

  trackByOffer(index: number, offer: AuctionOffer): string {
    return `${offer.bidder}-${offer.amount}-${index}`;
  }

  private isValidBid(value: number): boolean {
    return Number.isFinite(value) && value > this.currentBid;
  }

  private startCountdown(): void {
    this.updateCountdown();
    this.countdownTimerId = setInterval(() => this.updateCountdown(), 1000);
  }

  private loadProductFromRoute(params: ParamMap): void {
    const id = Number(params.get('id'));
    const selected = AUCTION_PRODUCTS.find((item) => item.id === id) ?? AUCTION_PRODUCTS[0];
    this.product = selected;
    this.auctionStartDate = new Date(selected.auctionStartDate);
    this.auctionEndDate = new Date(selected.auctionEndDate);
    this.offers = selected.offers.map((offer) => ({ ...offer }));
    this.currentBid = this.offers.length > 0 ? this.offers[0].amount : selected.price;
    this.bidAmount = this.currentBid + 10;
    this.maxBidAmount = 0;
    this.quickAmounts = [this.currentBid + 50, this.currentBid + 150, this.currentBid + 300];
    this.selectedQuickAmount = null;
    this.showAllOffers = false;
    this.selectedImage = selected.gallery[0] ?? selected.image;
  }

  private updateCountdown(): void {
    const now = new Date().getTime();
    const end = this.auctionEndDate.getTime();
    const diff = Math.max(0, end - now);
    const dayMs = 1000 * 60 * 60 * 24;
    const hourMs = 1000 * 60 * 60;
    const minuteMs = 1000 * 60;
    const days = Math.floor(diff / dayMs);
    const hours = Math.floor((diff % dayMs) / hourMs);
    const minutes = Math.floor((diff % hourMs) / minuteMs);
    const seconds = Math.floor((diff % minuteMs) / 1000);
    this.countdownText = `${this.pad(days)} j ${this.pad(hours)} h ${this.pad(minutes)} min ${this.pad(seconds)} s`;
  }

  private pad(value: number): string {
    return value.toString().padStart(2, '0');
  }
}
