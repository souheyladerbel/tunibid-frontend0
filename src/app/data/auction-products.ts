export type AuctionOffer = {
  bidder: string;
  country: string;
  quantity: number;
  timeAgo: string;
  amount: number;
};

export type AuctionProduct = {
  id: number;
  title: string;
  category: string;
  price: number;
  oldPrice: number;
  image: string;
  gallery: string[];
  selectedBy: string;
  estimationMin: number;
  estimationMax: number;
  reservePrice: number;
  auctionStartDate: string;
  auctionEndDate: string;
  offers: AuctionOffer[];
};

export const AUCTION_PRODUCTS: AuctionProduct[] = [
  {
    id: 1,
    title: 'PC Gamer',
    category: 'Luxe',
    price: 980,
    oldPrice: 990,
    image: 'assets/img/product01.png',
    gallery: ['assets/img/product01.png', 'assets/img/product03.png', 'assets/img/product06.png'],
    selectedBy: 'Maxime Betticare',
    estimationMin: 3000,
    estimationMax: 3500,
    reservePrice: 800,
    auctionStartDate: '2026-04-09T10:00:00',
    auctionEndDate: '2026-04-19T19:04:00',
    offers: [
      { bidder: 'Encherisseur 0092', country: 'HU', quantity: 3, timeAgo: 'il y a 2 h', amount: 500 },
      { bidder: 'Encherisseur 9941', country: 'DE', quantity: 19, timeAgo: 'il y a 4 h', amount: 440 },
      { bidder: 'Encherisseur 8210', country: 'FR', quantity: 158, timeAgo: 'il y a 6 h', amount: 420 },
    ],
  },
  {
    id: 2,
    title: 'Casque audio premium noir',
    category: 'Audio',
    price: 760,
    oldPrice: 820,
    image: 'assets/img/product02.png',
    gallery: ['assets/img/product02.png', 'assets/img/product04.png', 'assets/img/product05.png'],
    selectedBy: 'Nadia K.',
    estimationMin: 1200,
    estimationMax: 1800,
    reservePrice: 700,
    auctionStartDate: '2026-04-10T09:00:00',
    auctionEndDate: '2026-04-18T21:15:00',
    offers: [
      { bidder: 'Encherisseur 4421', country: 'FR', quantity: 12, timeAgo: 'il y a 1 h', amount: 760 },
      { bidder: 'Encherisseur 1302', country: 'IT', quantity: 7, timeAgo: 'il y a 3 h', amount: 730 },
      { bidder: 'Encherisseur 7720', country: 'ES', quantity: 5, timeAgo: 'il y a 6 h', amount: 710 },
    ],
  },
  {
    id: 3,
    title: 'Ultrabook Pro 14 pouces',
    category: 'Informatique',
    price: 1250,
    oldPrice: 1400,
    image: 'assets/img/product03.png',
    gallery: ['assets/img/product03.png', 'assets/img/product01.png', 'assets/img/product09.png'],
    selectedBy: 'Hichem B.',
    estimationMin: 2000,
    estimationMax: 2800,
    reservePrice: 1100,
    auctionStartDate: '2026-04-11T11:30:00',
    auctionEndDate: '2026-04-20T18:30:00',
    offers: [
      { bidder: 'Encherisseur 3050', country: 'DE', quantity: 2, timeAgo: 'il y a 40 min', amount: 1250 },
      { bidder: 'Encherisseur 6061', country: 'NL', quantity: 10, timeAgo: 'il y a 2 h', amount: 1210 },
      { bidder: 'Encherisseur 7420', country: 'FR', quantity: 4, timeAgo: 'il y a 5 h', amount: 1180 },
    ],
  },
  {
    id: 4,
    title: 'Montre connectee Edition Sport',
    category: 'Wearable',
    price: 460,
    oldPrice: 520,
    image: 'assets/img/product04.png',
    gallery: ['assets/img/product04.png', 'assets/img/product02.png', 'assets/img/product07.png'],
    selectedBy: 'Rym A.',
    estimationMin: 700,
    estimationMax: 1000,
    reservePrice: 430,
    auctionStartDate: '2026-04-12T08:00:00',
    auctionEndDate: '2026-04-21T17:45:00',
    offers: [
      { bidder: 'Encherisseur 1180', country: 'PT', quantity: 6, timeAgo: 'il y a 3 h', amount: 460 },
      { bidder: 'Encherisseur 2192', country: 'FR', quantity: 9, timeAgo: 'il y a 6 h', amount: 450 },
      { bidder: 'Encherisseur 9001', country: 'BE', quantity: 1, timeAgo: 'il y a 11 h', amount: 430 },
    ],
  },
];

