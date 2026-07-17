export interface Product {
  id: string;
  name: string;
  price: number; // in USD (or ETB equivalent, let's offer currency conversion or realistic prices)
  rating: number;
  reviewsCount: number;
  image: string;
  category: string;
  description: string;
  specifications: Record<string, string>;
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  stockCount: number;
  warranty: string;
  delivery: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  discount?: number; // e.g. 15 for 15% off
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  shippingAddress: string;
  paymentMethod: string;
  fullName: string;
  phone: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  telegram: string;
  addresses: string[];
  role?: string;
}

export type Language = 'en' | 'am';

export interface TranslationSet {
  // Navigation & Common
  home: string;
  shop: string;
  wishlist: string;
  cart: string;
  checkout: string;
  myAccount: string;
  reviews: string;
  deals: string;
  faq: string;
  aboutUs: string;
  contactUs: string;
  policies: string;
  searchPlaceholder: string;
  categories: string;
  allCategories: string;
  
  // Home Page
  latestDeals: string;
  featuredProducts: string;
  bestSellers: string;
  newArrivals: string;
  shopByCategory: string;
  viewDetails: string;
  addToCart: string;
  addedToCart: string;
  buyNow: string;
  
  // Product Page
  specifications: string;
  description: string;
  stockStatus: string;
  warranty: string;
  delivery: string;
  inStock: string;
  lowStock: string;
  outOfStock: string;
  writeReview: string;
  yourRating: string;
  yourReview: string;
  submitReview: string;
  
  // Shopping Cart & Wishlist
  yourCart: string;
  emptyCart: string;
  emptyWishlist: string;
  subtotal: string;
  shipping: string;
  total: string;
  proceedToCheckout: string;
  remove: string;
  item: string;
  items: string;
  
  // Checkout
  shippingInfo: string;
  paymentMethod: string;
  orderSummary: string;
  confirmOrder: string;
  fullName: string;
  address: string;
  phoneLabel: string;
  telegramLabel: string;
  cashOnDelivery: string;
  bankTransfer: string;
  telebirr: string;
  orderSuccess: string;
  orderSuccessDesc: string;
  continueShopping: string;
  
  // Account
  loginRegister: string;
  profile: string;
  orderHistory: string;
  savedAddresses: string;
  noOrders: string;
  noAddresses: string;
  logout: string;
  saveChanges: string;
  
  // FAQ & About
  ourStory: string;
  ourMission: string;
  whyChooseUs: string;
}
