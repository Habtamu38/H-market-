import React, { useState, useEffect } from 'react';
import {
  Laptop,
  Smartphone,
  Watch,
  Headphones,
  Camera,
  Gamepad2,
  Tv,
  Volume2,
  Keyboard,
  Heart,
  Star,
  Zap,
  Plus,
  Minus,
  Check,
  Truck,
  ShieldCheck,
  Clock,
  User,
  MapPin,
  CreditCard,
  Lock,
  MessageSquare,
  Send,
  Globe,
  Phone,
  Mail,
  Trash2,
  ExternalLink,
  Award,
  Sparkles,
  ShoppingBag,
  BadgePercent,
  ArrowRight,
  ShieldAlert,
  ChevronRight,
  Search,
  Printer,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Subcomponents and Assets
import { Language, Product, CartItem, Review, Order, UserProfile } from './types';
import { translations } from './translations';
import { PRODUCTS, INITIAL_REVIEWS, FAQS } from './data';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import { AuthSection } from './components/AuthSection';
import AdminProductManager from './components/AdminProductManager';
import PaymentSlip from './components/PaymentSlip';

type View =
  | 'home'
  | 'shop'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'account'
  | 'faq'
  | 'about'
  | 'contact'
  | 'policies'
  | 'deals'
  | 'reviews';

export default function App() {
  // --- Persistent States ---
  const [lang, setLang] = useState<Language>(() => {
    const stored = localStorage.getItem('hmarket_lang');
    return (stored as Language) || 'en';
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('hmarket_cart');
    return stored ? JSON.parse(stored) : [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const stored = localStorage.getItem('hmarket_wishlist');
    return stored ? JSON.parse(stored) : [];
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const stored = localStorage.getItem('hmarket_products');
    return stored ? JSON.parse(stored) : PRODUCTS;
  });

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState<boolean>(false);

  const [reviews, setReviews] = useState<Review[]>(() => {
    const stored = localStorage.getItem('hmarket_reviews');
    return stored ? JSON.parse(stored) : INITIAL_REVIEWS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const stored = localStorage.getItem('hmarket_orders');
    return stored ? JSON.parse(stored) : [];
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('hmarket_is_logged_in') === 'true';
  });

  const [registeredUsers, setRegisteredUsers] = useState<any[]>(() => {
    const stored = localStorage.getItem('hmarket_registered_users');
    let users = stored ? JSON.parse(stored) : [];
    
    // Ensure both demo and Habtamu Abiyu are present in the list
    const demoExists = users.some((u: any) => u.email === 'demo@hmarket.com');
    const adminExists = users.some((u: any) => u.email === 'habteofat@gmail.com' || u.name.toLowerCase() === 'habtamu abiyu');
    
    let needsUpdate = false;
    if (!demoExists) {
      users.push({
        name: 'Fasika Solomon',
        email: 'demo@hmarket.com',
        phone: '+251 938 680 030',
        telegram: '@fasika_sol',
        password: 'password123',
        addresses: ['Bole, Medhanialem, Addis Ababa', 'Megenagna, Behind Zefmesh, Addis Ababa'],
      });
      needsUpdate = true;
    }
    if (!adminExists) {
      users.push({
        name: 'Habtamu Abiyu',
        email: 'habteofat@gmail.com',
        phone: '+251 938 680 030',
        telegram: '@On838',
        password: '85835452Ha&',
        role: 'admin',
        addresses: ['Bole Road, Addis Ababa'],
      });
      needsUpdate = true;
    }
    
    if (needsUpdate) {
      localStorage.setItem('hmarket_registered_users', JSON.stringify(users));
    }
    return users;
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    const stored = localStorage.getItem('hmarket_profile');
    if (stored) return JSON.parse(stored);
    
    // Default fallback (synchronized with demo account)
    return {
      name: 'Fasika Solomon',
      email: 'demo@hmarket.com',
      phone: '+251 938 680 030',
      telegram: '@fasika_sol',
      addresses: ['Bole, Medhanialem, Addis Ababa', 'Megenagna, Behind Zefmesh, Addis Ababa'],
      role: 'user',
    };
  });

  // --- UI States ---
  const [currentView, setView] = useState<View>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
  // Sorting for Shop Page
  const [sortBy, setSortBy] = useState<'popular' | 'priceAsc' | 'priceDesc' | 'discount'>('popular');

  // Checkout form
  const [checkoutName, setCheckoutName] = useState(profile.name);
  const [checkoutPhone, setCheckoutPhone] = useState(profile.phone);
  const [checkoutAddress, setCheckoutAddress] = useState(profile.addresses[0] || '');
  const [checkoutTelegram, setCheckoutTelegram] = useState(profile.telegram);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'telebirr' | 'bank'>('cod');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<Order | null>(null);
  const [selectedPrintOrder, setSelectedPrintOrder] = useState<Order | null>(null);

  // Contact page form
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Active Hero Slide
  const [heroIndex, setHeroIndex] = useState(0);

  // Theme support
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('hmarket_theme') as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('hmarket_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Admin Panel & Store Config states
  const [activeProfileTab, setActiveProfileTab] = useState<'profile' | 'admin'>('profile');
  const [adminTab, setAdminTab] = useState<'stats' | 'orders' | 'products' | 'users' | 'settings'>('stats');
  const [telebirrPhone, setTelebirrPhone] = useState(() => localStorage.getItem('hmarket_telebirr_phone') || '0938680030');
  const [hotlinePhone, setHotlinePhone] = useState(() => localStorage.getItem('hmarket_hotline_phone') || '+251 938 680 030');
  const [showroomAddr, setShowroomAddr] = useState(() => localStorage.getItem('hmarket_showroom_addr') || 'Bole Road, Addis Ababa');

  // Sync data to Local Storage
  useEffect(() => {
    localStorage.setItem('hmarket_telebirr_phone', telebirrPhone);
  }, [telebirrPhone]);

  useEffect(() => {
    localStorage.setItem('hmarket_hotline_phone', hotlinePhone);
  }, [hotlinePhone]);

  useEffect(() => {
    localStorage.setItem('hmarket_showroom_addr', showroomAddr);
  }, [showroomAddr]);

  useEffect(() => {
    localStorage.setItem('hmarket_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('hmarket_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('hmarket_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('hmarket_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('hmarket_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('hmarket_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('hmarket_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('hmarket_is_logged_in', String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('hmarket_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  // Autoplay hero banner every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev === 2 ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const t = translations[lang];

  // --- Product Management Actions ---
  const handleAddProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
  };

  const handleUpdateProduct = (updatedProd: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProd.id ? updatedProd : p)));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // --- Cart & Wishlist actions ---
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, amount: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + amount;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleAddReview = (productId: string, author: string, rating: number, comment: string) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId,
      author,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
    };
    setReviews((prev) => [newReview, ...prev]);

    // Update product overall rating in our head state or just let reviews carry it
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const subtotal = cart.reduce((total, item) => {
      const finalPrice = item.product.discount
        ? item.product.price * (1 - item.product.discount / 100)
        : item.product.price;
      return total + finalPrice * item.quantity;
    }, 0);

    const discountAmount = promoApplied ? subtotal * 0.1 : 0;
    const finalTotal = subtotal - discountAmount;

    const newOrder: Order = {
      id: `HM-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleString(),
      items: [...cart],
      total: finalTotal,
      status: 'Processing',
      shippingAddress: checkoutAddress,
      paymentMethod: paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'telebirr' ? 'Telebirr' : 'Bank Transfer',
      fullName: checkoutName,
      phone: checkoutPhone,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setOrderSuccess(newOrder);
    setCart([]); // clear cart
    setPromoApplied(false);
    setPromoCode('');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setProfile({
      name: '',
      email: '',
      phone: '',
      telegram: '',
      addresses: [],
    });
  };

  const handleAuthSuccess = (userProfile: UserProfile) => {
    setProfile(userProfile);
    setIsLoggedIn(true);
    setCheckoutName(userProfile.name);
    setCheckoutPhone(userProfile.phone);
    setCheckoutAddress(userProfile.addresses[0] || '');
    setCheckoutTelegram(userProfile.telegram || '');
  };

  const handleRegisterUser = (newUser: any) => {
    setRegisteredUsers((prev) => {
      const updated = [...prev, newUser];
      return updated;
    });
  };

  // --- Category Icon Mapper ---
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Laptop':
        return <Laptop className="h-5 w-5" />;
      case 'Smartphone':
        return <Smartphone className="h-5 w-5" />;
      case 'Watch':
        return <Watch className="h-5 w-5" />;
      case 'Headphones':
        return <Headphones className="h-5 w-5" />;
      case 'Camera':
        return <Camera className="h-5 w-5" />;
      case 'Gamepad2':
        return <Gamepad2 className="h-5 w-5" />;
      case 'Tv':
        return <Tv className="h-5 w-5" />;
      case 'Volume2':
        return <Volume2 className="h-5 w-5" />;
      case 'Keyboard':
        return <Keyboard className="h-5 w-5" />;
      default:
        return <Laptop className="h-5 w-5" />;
    }
  };

  // --- Product Filter and Sort Engine ---
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    const priceA = a.discount ? a.price * (1 - a.discount / 100) : a.price;
    const priceB = b.discount ? b.price * (1 - b.discount / 100) : b.price;

    if (sortBy === 'priceAsc') return priceA - priceB;
    if (sortBy === 'priceDesc') return priceB - priceA;
    if (sortBy === 'discount') return (b.discount || 0) - (a.discount || 0);
    return b.rating - a.rating; // popularity default
  });

  // --- Hero Slides Data ---
  const HERO_SLIDES = [
    {
      titleEn: 'Experience the M3 Max Power',
      titleAm: 'የ M3 Max ጉልበትን ይለማመዱ',
      descEn: 'The Ultimate MacBook Pro 16" with stunning Liquid Retina XDR. Built for true creators and developers.',
      descAm: 'አስደናቂው ማክቡክ ፕሮ 16" በLiquid Retina XDR። ለእውነተኛ ባለሙያዎች የተሰራ ላፕቶፕ።',
      ctaEn: 'View Details',
      ctaAm: 'ዝርዝር እይ',
      productId: 'lap-01',
      bgImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&auto=format&fit=crop&q=80',
    },
    {
      titleEn: 'Titanium iPhone 15 Pro Max',
      titleAm: 'አስደናቂው የታይታኒየም አይፎን 15 ፕሮ ማክስ',
      descEn: 'Stronger and lighter. Pro-class GPU, incredible 5x optical zoom, and 1-hour fast shipping in Addis.',
      descAm: 'የበለጠ ጠንካራ እና ቀላል። ፕሮ-ደረጃ ግራፊክስ፣ አስደናቂ ባለ 5x ኦፕቲካል ማጉያ ካሜራ እና በአዲስ አበባ ፈጣን ማድረሻ።',
      ctaEn: 'Shop Now',
      ctaAm: 'አሁን ይግዙ',
      productId: 'phone-01',
      bgImage: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&auto=format&fit=crop&q=80',
    },
    {
      titleEn: 'Welcome to the Mobile AI Era',
      titleAm: 'እንኳን ወደ ስማርት AI ዘመን በሰላም መጡ',
      descEn: 'Galaxy S24 Ultra with powerful Snapdragon 8 Gen 3, integrated S-Pen and magical AI capabilities.',
      descAm: 'የሳምሰንግ ጋላክሲ ኤስ24 አልትራ ከኃይለኛው Snapdragon 8 Gen 3፣ ኤስ-ፔን እና አስማታዊ AI ረዳት ጋር።',
      ctaEn: 'Get Discount',
      ctaAm: 'ቅናሽ ያግኙ',
      productId: 'phone-02',
      bgImage: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=1200&auto=format&fit=crop&q=80',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-bg-page font-sans text-text-main antialiased transition-colors duration-300">
      
      {/* Header component */}
      <Header
        lang={lang}
        onSetLang={setLang}
        currentView={currentView}
        onSetView={(v) => {
          setView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cart={cart}
        wishlist={wishlist}
        searchQuery={searchQuery}
        onSetSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        isLoggedIn={isLoggedIn}
        profile={profile}
        hotlinePhone={hotlinePhone}
        theme={theme}
        onToggleTheme={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
      />

      {/* Main Container */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          
          {/* HOME VIEW */}
          {currentView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-12 pb-16"
            >
              {/* Hero Banner Section */}
              <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6">
                <div id="hero-banner" className="relative h-[380px] md:h-[420px] w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#2563EB] to-[#1d4ed8] text-white shadow-xl">
                  <div className="absolute inset-0">
                    <img
                      src={HERO_SLIDES[heroIndex].bgImage}
                      alt="Hero"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center opacity-30 transition-all duration-1000 ease-in-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/40 to-transparent" />
                  </div>

                  <div className="relative mx-auto flex h-full max-w-5xl flex-col justify-center px-8 md:px-12">
                    <div className="max-w-xl space-y-3.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F59E0B] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-950">
                        <Sparkles className="h-3 w-3 text-slate-950" />
                        {lang === 'am' ? 'የH-MARKET ልዩ ቅናሾች' : 'H-MARKET SPECIAL FEATURE'}
                      </span>
                      
                      <h1 className="font-sans text-2xl font-black tracking-tight sm:text-3xl md:text-4xl leading-tight text-white">
                        {lang === 'am' ? HERO_SLIDES[heroIndex].titleAm : HERO_SLIDES[heroIndex].titleEn}
                      </h1>
                      
                      <p className="text-xs text-blue-100 md:text-sm leading-relaxed max-w-md">
                        {lang === 'am' ? HERO_SLIDES[heroIndex].descAm : HERO_SLIDES[heroIndex].descEn}
                      </p>

                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={() => {
                            const prod = products.find((p) => p.id === HERO_SLIDES[heroIndex].productId);
                            if (prod) {
                              setSelectedProduct(prod);
                              setIsDetailModalOpen(true);
                            }
                          }}
                          className="rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#2563EB] transition-all hover:bg-blue-50 active:scale-95 shadow-lg"
                        >
                          {lang === 'am' ? HERO_SLIDES[heroIndex].ctaAm : HERO_SLIDES[heroIndex].ctaEn}
                        </button>
                        <button
                          onClick={() => setView('shop')}
                          className="rounded-full bg-white/10 px-5 py-2.5 text-xs font-bold text-white border border-white/20 backdrop-blur-xs transition-colors hover:bg-white/20"
                        >
                          {lang === 'am' ? 'ሁሉንም ምርቶች እይ' : 'Explore All'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Hero Dots Navigation */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                    {HERO_SLIDES.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setHeroIndex(i)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          heroIndex === i ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Shop by Category Circles Section */}
              <div id="shop-by-category" className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-sans text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                      {t.shopByCategory}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {lang === 'am' ? 'የሚፈልጉትን ምድብ ይምረጡ' : 'Select a category to view items'}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCategory(null);
                      setView('shop');
                    }}
                    className="flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#1d4ed8] transition-colors"
                  >
                    <span>{lang === 'am' ? 'ሁሉንም እይ' : 'See All'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Circles Grid */}
                <div className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-5 md:grid-cols-9">
                  {[
                    { id: 'Laptops', nameEn: 'Laptops', nameAm: 'ላፕቶፕ', icon: 'Laptop', color: 'bg-indigo-50 text-indigo-600' },
                    { id: 'Smartphones', nameEn: 'Smartphones', nameAm: 'ስልክ', icon: 'Smartphone', color: 'bg-emerald-50 text-emerald-600' },
                    { id: 'Smart Watches', nameEn: 'Smart Watches', nameAm: 'ስማርት ሰዓት', icon: 'Watch', color: 'bg-amber-50 text-amber-600' },
                    { id: 'Headphones', nameEn: 'Headphones', nameAm: 'ጆሮ ማዳመጫ', icon: 'Headphones', color: 'bg-purple-50 text-purple-600' },
                    { id: 'Cameras', nameEn: 'Cameras', nameAm: 'ካሜራ', icon: 'Camera', color: 'bg-rose-50 text-rose-600' },
                    { id: 'Gaming', nameEn: 'Gaming', nameAm: 'ጌሚንግ', icon: 'Gamepad2', color: 'bg-cyan-50 text-cyan-600' },
                    { id: 'TVs', nameEn: 'TVs', nameAm: 'ቲቪዎች', icon: 'Tv', color: 'bg-blue-50 text-blue-600' },
                    { id: 'Speakers', nameEn: 'Speakers', nameAm: 'ስፒከሮች', icon: 'Volume2', color: 'bg-orange-50 text-orange-600' },
                    { id: 'Accessories', nameEn: 'Accessories', nameAm: 'አክሰሰሪ', icon: 'Keyboard', color: 'bg-teal-50 text-teal-600' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setView('shop');
                      }}
                      className="group flex flex-col items-center text-center focus:outline-none"
                    >
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${cat.color} shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:shadow-md`}>
                        {getCategoryIcon(cat.icon)}
                      </div>
                      <span className="mt-2 text-[11px] font-bold text-slate-700 transition-colors group-hover:text-[#2563EB]">
                        {lang === 'am' ? cat.nameAm : cat.nameEn}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Best Sellers Sections */}
              <div id="best-sellers" className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="flex items-center gap-2 mb-6">
                  <span className="rounded-full bg-amber-100 p-1 text-amber-600">
                    <Star className="h-4.5 w-4.5 fill-amber-500 text-amber-500" />
                  </span>
                  <div>
                    <h2 className="font-sans text-lg font-bold text-slate-900 md:text-xl">
                      {t.bestSellers}
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      {lang === 'am' ? 'በደንበኞቻችን በብዛት የተመረጡ ምርጥ የኤሌክትሮኒክስ እቃዎች' : 'Top choice items loved by our active shoppers'}
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
                  {products.filter((p) => p.isBestSeller).slice(0, 4).map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      lang={lang}
                      onViewDetails={(prod) => {
                        setSelectedProduct(prod);
                        setIsDetailModalOpen(true);
                      }}
                      onAddToCart={handleAddToCart}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={wishlist.some((w) => w.id === p.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Promo Interactive Card Banner */}
              <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="relative overflow-hidden rounded-3xl bg-blue-600 text-white shadow-xl">
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-blue-500/30 blur-2xl" />
                  <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-64 w-64 rounded-full bg-amber-500/20 blur-2xl" />
                  
                  <div className="relative flex flex-col items-center justify-between gap-6 p-8 md:flex-row md:p-12">
                    <div className="space-y-3 text-center md:text-left">
                      <span className="rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold text-slate-950 uppercase tracking-widest">
                        {lang === 'am' ? 'በቴሌግራም ያግኙን' : 'TELEGRAM CHANNEL PROMO'}
                      </span>
                      <h3 className="font-sans text-2xl font-black leading-tight sm:text-3xl">
                        {lang === 'am' ? 'በየቀኑ ልዩ ዋጋዎች በቴሌግራማችን @On838' : 'Get Special Discounts on Telegram @On838'}
                      </h3>
                      <p className="max-w-xl text-xs text-blue-100 leading-relaxed">
                        {lang === 'am'
                          ? 'የቴሌግራም ቻናላችንን በመቀላቀል ፈጣን ቅናሾችን፣ አዳዲስ የገቡ ምርቶችን እና ልዩ ስጦታዎችን በቅድሚያ ያግኙ። ለመጠየቅ በቀጥታ መልእክት ይላኩ።'
                          : 'Join our exclusive Telegram channel to enjoy active coupon codes, early arrivals, and direct chat support with our specialists.'}
                      </p>
                    </div>

                    <a
                      href="https://t.me/On838"
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 rounded-full bg-amber-400 px-8 py-4 text-xs font-black text-slate-950 shadow-md transition-all hover:bg-amber-300 hover:scale-105"
                    >
                      {lang === 'am' ? 'ቴሌግራም ይቀላቀሉ' : 'Join Channel @On838'}
                    </a>
                  </div>
                </div>
              </div>

              {/* New Arrivals Section */}
              <div id="new-arrivals" className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="flex items-center gap-2 mb-6">
                  <span className="rounded-full bg-blue-100 p-1 text-blue-600">
                    <Zap className="h-4.5 w-4.5 fill-blue-500 text-blue-500" />
                  </span>
                  <div>
                    <h2 className="font-sans text-lg font-bold text-slate-900 md:text-xl">
                      {t.newArrivals}
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      {lang === 'am' ? 'እነሆ የቅርብ ጊዜ አዳዲስ በገበያ ላይ የዋሉ ዘመናዊ ምርቶች' : 'Freshly added top notch technology gear'}
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
                  {products.filter((p) => p.isNew).slice(0, 4).map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      lang={lang}
                      onViewDetails={(prod) => {
                        setSelectedProduct(prod);
                        setIsDetailModalOpen(true);
                      }}
                      onAddToCart={handleAddToCart}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={wishlist.some((w) => w.id === p.id)}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* SHOP CATALOG VIEW */}
          {currentView === 'shop' && (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 py-8 md:px-6"
            >
              <div className="flex flex-col gap-6 md:flex-row">
                
                {/* Left Sidebar Filters */}
                <div className="w-full shrink-0 md:w-64">
                  <div className="rounded-2xl border border-border-main bg-bg-card p-5 shadow-xs space-y-6">
                    <div>
                      <h3 className="font-sans text-sm font-bold text-text-main mb-3 uppercase tracking-wider">
                        {t.categories}
                      </h3>
                      <div className="flex flex-col gap-1.5">
                        <button
                          onClick={() => setSelectedCategory(null)}
                          className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                            selectedCategory === null
                              ? 'bg-blue-50 text-blue-600'
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span>{t.allCategories}</span>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">
                            {products.length}
                          </span>
                        </button>
                        
                        {[
                          { id: 'Laptops', nameEn: 'Laptops', nameAm: 'ላፕቶፖች' },
                          { id: 'Smartphones', nameEn: 'Smartphones', nameAm: 'ስማርት ስልኮች' },
                          { id: 'Smart Watches', nameEn: 'Smart Watches', nameAm: 'ስማርት ሰዓቶች' },
                          { id: 'Headphones', nameEn: 'Headphones', nameAm: 'ጆሮ ማዳመጫዎች' },
                          { id: 'Cameras', nameEn: 'Cameras', nameAm: 'ካሜራዎች' },
                          { id: 'Gaming', nameEn: 'Gaming', nameAm: 'ጌሚንግ' },
                          { id: 'TVs', nameEn: 'TVs', nameAm: 'ቲቪዎች' },
                          { id: 'Speakers', nameEn: 'Speakers', nameAm: 'ስፒከሮች' },
                          { id: 'Accessories', nameEn: 'Accessories', nameAm: 'አክሰሰሪዎች' },
                        ].map((cat) => {
                          const count = products.filter((p) => p.category === cat.id).length;
                          return (
                            <button
                              key={cat.id}
                              onClick={() => setSelectedCategory(cat.id)}
                              className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                                selectedCategory === cat.id
                                  ? 'bg-blue-50 text-blue-600'
                                  : 'text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              <span>{lang === 'am' ? cat.nameAm : cat.nameEn}</span>
                              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">
                                {count}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Filter Hotline Card removed */}
                  </div>
                </div>

                {/* Right Products Catalog Area */}
                <div className="flex-1 space-y-6">
                  {/* Top Bar (Search Query Display & Sorting controls) */}
                  <div className="flex flex-col gap-4 rounded-2xl border border-border-main bg-bg-card p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-base font-bold text-text-main">
                        {selectedCategory
                          ? lang === 'am'
                            ? `ምድብ፦ ${selectedCategory}`
                            : `Category: ${selectedCategory}`
                          : t.allCategories}
                      </h2>
                      <p className="text-xs text-text-muted mt-0.5">
                        {lang === 'am'
                          ? `${filteredProducts.length} ምርቶች ተገኝተዋል`
                          : `Showing ${filteredProducts.length} items found`}
                      </p>
                    </div>

                    {/* Mobile Search input overlay */}
                    <div className="relative flex-1 max-w-xs md:hidden">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2 pl-9 text-xs focus:bg-white focus:outline-none"
                        placeholder={t.searchPlaceholder}
                      />
                      <Search className="absolute top-2.5 left-3 h-3.5 w-3.5 text-slate-400" />
                    </div>

                    {/* Sorting dropdown */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-500">
                        {lang === 'am' ? 'አደራደር፦' : 'Sort By:'}
                      </span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none"
                      >
                        <option value="popular">{lang === 'am' ? 'ታዋቂነት (ደረጃ)' : 'Popularity (Rating)'}</option>
                        <option value="priceAsc">{lang === 'am' ? 'ዋጋ (ከትንሽ ወደ ትልቅ)' : 'Price: Low to High'}</option>
                        <option value="priceDesc">{lang === 'am' ? 'ዋጋ (ከትልቅ ወደ ትንሸ)' : 'Price: High to Low'}</option>
                        <option value="discount">{lang === 'am' ? 'ከፍተኛ ቅናሽ ያላቸው' : 'Hot Discounts'}</option>
                      </select>
                    </div>
                  </div>

                  {/* Products Grid */}
                  {filteredProducts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white py-16 px-6 text-center text-slate-400">
                      <ShieldAlert className="mb-3 h-12 w-12 opacity-30 text-slate-400" />
                      <p className="text-sm font-semibold">
                        {lang === 'am' ? 'ምንም የሚዛመድ ምርት አልተገኘም።' : 'No products match your current filters.'}
                      </p>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedCategory(null);
                        }}
                        className="mt-4 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                      >
                        {lang === 'am' ? 'ሁሉንም ዳግም አስጀምር' : 'Reset All Filters'}
                      </button>
                    </div>
                  ) : (
                    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredProducts.map((p) => (
                        <ProductCard
                          key={p.id}
                          product={p}
                          lang={lang}
                          onViewDetails={(prod) => {
                            setSelectedProduct(prod);
                            setIsDetailModalOpen(true);
                          }}
                          onAddToCart={handleAddToCart}
                          onToggleWishlist={handleToggleWishlist}
                          isWishlisted={wishlist.some((w) => w.id === p.id)}
                        />
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          )}

          {/* WISHLIST VIEW */}
          {currentView === 'wishlist' && (
            <motion.div
              key="wishlist"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 py-12 md:px-6"
            >
              <h2 className="font-sans text-xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6">
                {t.wishlist} ({wishlist.length})
              </h2>

              {wishlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl bg-white py-16 px-6 text-center text-slate-400 shadow-xs border border-slate-100">
                  <Heart className="mb-3 h-12 w-12 text-slate-300" />
                  <p className="text-sm font-semibold">{t.emptyWishlist}</p>
                  <button
                    onClick={() => setView('shop')}
                    className="mt-4 rounded-full bg-blue-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-blue-700 transition-colors"
                  >
                    {lang === 'am' ? 'ወደ ሱቅ ሂድ' : 'Browse Catalog'}
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
                  {wishlist.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      lang={lang}
                      onViewDetails={(prod) => {
                        setSelectedProduct(prod);
                        setIsDetailModalOpen(true);
                      }}
                      onAddToCart={handleAddToCart}
                      onToggleWishlist={handleToggleWishlist}
                      isWishlisted={true}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* SHOPPING CART VIEW */}
          {currentView === 'cart' && (
            <motion.div
              key="cart"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 py-12 md:px-6"
            >
              <h2 className="font-sans text-xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6">
                {t.yourCart}
              </h2>

              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl bg-white py-16 px-6 text-center text-slate-400 shadow-xs border border-slate-100">
                  <ShoppingBag className="mb-3 h-12 w-12 text-slate-300" />
                  <p className="text-sm font-semibold">{t.emptyCart}</p>
                  <button
                    onClick={() => setView('shop')}
                    className="mt-4 rounded-full bg-blue-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-blue-700 transition-colors"
                  >
                    {lang === 'am' ? 'ወደ ግዢ ሂድ' : 'Continue Shopping'}
                  </button>
                </div>
              ) : (
                <div className="grid gap-8 md:grid-cols-3">
                  
                  {/* Cart Table List */}
                  <div className="space-y-4 md:col-span-2">
                    {cart.map((item) => {
                      const itemPrice = item.product.discount
                        ? item.product.price * (1 - item.product.discount / 100)
                        : item.product.price;
                      return (
                        <div
                          key={item.product.id}
                          className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs sm:flex-row sm:items-center"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="h-20 w-20 rounded-xl object-cover object-center bg-slate-50 shrink-0 self-center"
                          />
                          <div className="flex-1">
                            <h3 className="font-sans text-sm font-bold text-slate-900">
                              {item.product.name}
                            </h3>
                            <span className="text-xs text-slate-400 block mt-0.5">
                              {item.product.category}
                            </span>
                            <div className="mt-2 text-sm font-extrabold text-slate-950">
                              ${itemPrice.toLocaleString()}
                              {item.product.discount && (
                                <span className="text-xs text-slate-400 font-medium line-through ml-2">
                                  ${item.product.price}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Controls */}
                          <div className="flex items-center justify-between gap-4 sm:justify-end">
                            <div className="flex items-center rounded-lg border border-slate-100 bg-slate-50/50 p-1">
                              <button
                                onClick={() => handleUpdateCartQuantity(item.product.id, -1)}
                                className="flex h-7 w-7 items-center justify-center rounded bg-white text-slate-600 hover:bg-slate-100"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-bold text-slate-800">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => handleUpdateCartQuantity(item.product.id, 1)}
                                className="flex h-7 w-7 items-center justify-center rounded bg-white text-slate-600 hover:bg-slate-100"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <button
                              onClick={() => handleRemoveFromCart(item.product.id)}
                              className="text-red-500 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"
                              title={t.remove}
                            >
                              <Trash2 className="h-4.5 w-4.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Summary card */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs h-fit space-y-6">
                    <h3 className="font-sans text-sm font-bold text-slate-900 uppercase tracking-wider pb-3 border-b border-slate-100">
                      {lang === 'am' ? 'የትዕዛዝ ማጠቃለያ' : 'Order Summary'}
                    </h3>

                    {/* Interactive Promo Code Form */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">
                        {lang === 'am' ? 'የቅናሽ ኮድ' : 'Promo Code (HMARKET10)'}
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          disabled={promoApplied}
                          className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none focus:bg-white"
                          placeholder="HMARKET10"
                        />
                        <button
                          onClick={() => {
                            if (promoCode.trim().toUpperCase() === 'HMARKET10') {
                              setPromoApplied(true);
                            }
                          }}
                          disabled={promoApplied}
                          className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:bg-emerald-500 disabled:text-white"
                        >
                          {promoApplied ? <Check className="h-4 w-4" /> : lang === 'am' ? 'ተግብር' : 'Apply'}
                        </button>
                      </div>
                      {promoApplied && (
                        <p className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                          <BadgePercent className="h-3.5 w-3.5" />
                          <span>{lang === 'am' ? '10% ቅናሽ ተሰርቷል!' : '10% coupon discount applied!'}</span>
                        </p>
                      )}
                    </div>

                    {/* Ledger Calculations */}
                    <div className="space-y-3 text-xs border-t border-slate-100 pt-4">
                      <div className="flex justify-between font-semibold text-slate-500">
                        <span>{t.subtotal}</span>
                        <span>
                          $
                          {cart
                            .reduce((sum, item) => {
                              const finalPrice = item.product.discount
                                ? item.product.price * (1 - item.product.discount / 100)
                                : item.product.price;
                              return sum + finalPrice * item.quantity;
                            }, 0)
                            .toLocaleString()}
                        </span>
                      </div>
                      {promoApplied && (
                        <div className="flex justify-between font-semibold text-emerald-600">
                          <span>{lang === 'am' ? 'ቅናሽ (10%)' : 'Discount (10%)'}</span>
                          <span>
                            -$
                            {(
                              cart.reduce((sum, item) => {
                                const finalPrice = item.product.discount
                                  ? item.product.price * (1 - item.product.discount / 100)
                                  : item.product.price;
                                return sum + finalPrice * item.quantity;
                              }, 0) * 0.1
                            ).toLocaleString()}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between font-semibold text-slate-500">
                        <span>{t.shipping}</span>
                        <span className="text-emerald-600 font-bold uppercase">
                          {lang === 'am' ? 'በነጻ' : 'FREE'}
                        </span>
                      </div>
                      <div className="flex justify-between font-extrabold text-slate-950 text-sm border-t border-slate-100 pt-3">
                        <span>{t.total}</span>
                        <span>
                          $
                          {(
                            cart.reduce((sum, item) => {
                              const finalPrice = item.product.discount
                                ? item.product.price * (1 - item.product.discount / 100)
                                : item.product.price;
                              return sum + finalPrice * item.quantity;
                            }, 0) * (promoApplied ? 0.9 : 1)
                          ).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setView('checkout')}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-blue-700 active:bg-blue-800"
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>{t.proceedToCheckout}</span>
                    </button>
                  </div>

                </div>
              )}
            </motion.div>
          )}

          {/* CHECKOUT VIEW */}
          {currentView === 'checkout' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 py-12 md:px-6"
            >
              {orderSuccess ? (
                // Success screen
                <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 border border-slate-100 shadow-xl text-center space-y-6">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="h-8 w-8 stroke-[3]" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-sans text-xl font-bold text-slate-900">
                      {t.orderSuccess}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {t.orderSuccessDesc}
                    </p>
                  </div>

                  {/* Order Card details summary */}
                  <div className="rounded-xl bg-slate-50 p-4 text-left text-xs space-y-2 border border-slate-100">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-500">{lang === 'am' ? 'የትዕዛዝ ቁጥር፦' : 'Order Reference:'}</span>
                      <span className="text-slate-900 font-bold">{orderSuccess.id}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-500">{lang === 'am' ? 'ቀን፦' : 'Date Placed:'}</span>
                      <span className="text-slate-900">{orderSuccess.date}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-500">{t.fullName}</span>
                      <span className="text-slate-900">{orderSuccess.fullName}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-500">{lang === 'am' ? 'ስልክ ቁጥር፦' : 'Phone:'}</span>
                      <span className="text-slate-900">{orderSuccess.phone}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-500">{t.paymentMethod}</span>
                      <span className="text-slate-900">{orderSuccess.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between font-extrabold text-sm border-t border-slate-200/60 pt-2 mt-1">
                      <span className="text-slate-800">{t.total}</span>
                      <span className="text-slate-900">${orderSuccess.total.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Print Payment Slip Button */}
                  <div className="pt-2">
                    <button
                      onClick={() => setSelectedPrintOrder(orderSuccess)}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2563EB] py-3 text-xs font-black border border-blue-200/40 transition-all active:scale-95 shadow-xs"
                    >
                      <Printer className="h-4.5 w-4.5" />
                      <span>{lang === 'am' ? 'የክፍያ ማረጋገጫ ደረሰኝ አትም' : 'Print Payment Receipt Slip'}</span>
                    </button>
                  </div>

                  <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                    <button
                      onClick={() => {
                        setOrderSuccess(null);
                        setView('home');
                      }}
                      className="flex-1 rounded-xl bg-blue-600 py-3 text-xs font-bold text-white hover:bg-blue-700"
                    >
                      {t.continueShopping}
                    </button>
                    <button
                      onClick={() => {
                        setOrderSuccess(null);
                        setView('account');
                      }}
                      className="flex-1 rounded-xl bg-slate-100 py-3 text-xs font-bold text-slate-700 hover:bg-slate-200"
                    >
                      {lang === 'am' ? 'የትዕዛዝ ታሪክ እይ' : 'View Order History'}
                    </button>
                  </div>
                </div>
              ) : (
                // Checkout form entry
                <div className="space-y-6">
                  {!isLoggedIn && (
                    <div className="rounded-2xl bg-blue-50/50 border border-blue-100 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-[#2563EB] shrink-0">
                          <User className="h-5 w-5" />
                        </div>
                        <div className="text-left">
                          <h4 className="text-xs font-bold text-slate-900">
                            {lang === 'am' ? 'በአካውንትዎ ይዘዙ' : 'Order with your Account'}
                          </h4>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-normal">
                            {lang === 'am'
                              ? 'ስልክ ቁጥር፣ አድራሻ እና የትዕዛዝ ታሪክ በራስ-ሰር ለመሙላት ይግቡ ወይም አካውንት ይፍጠሩ።'
                              : 'Sign in or create an account to autofill your information and save this order to your history.'}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setView('account')}
                        className="rounded-xl bg-[#2563EB] px-4.5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition-colors shrink-0"
                      >
                        {t.loginRegister}
                      </button>
                    </div>
                  )}

                  <div className="grid gap-8 md:grid-cols-3">
                  {/* Left form entry */}
                  <div className="md:col-span-2">
                    <form onSubmit={handlePlaceOrder} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-6">
                      <h3 className="font-sans text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                        {t.shippingInfo}
                      </h3>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-[10px] font-bold text-slate-500 uppercase">
                            {t.fullName} *
                          </label>
                          <input
                            type="text"
                            required
                            value={checkoutName}
                            onChange={(e) => setCheckoutName(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
                            placeholder="e.g. Fasika Solomon"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-500 uppercase">
                            {t.phoneLabel} *
                          </label>
                          <input
                            type="tel"
                            required
                            value={checkoutPhone}
                            onChange={(e) => setCheckoutPhone(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
                            placeholder="e.g. +251 938 680 030"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">
                            {t.address} *
                          </label>
                          <input
                            type="text"
                            required
                            value={checkoutAddress}
                            onChange={(e) => setCheckoutAddress(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
                            placeholder="e.g. Bole Medhanialem, Building 3, Flat 2"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">
                            {t.telegramLabel}
                          </label>
                          <input
                            type="text"
                            value={checkoutTelegram}
                            onChange={(e) => setCheckoutTelegram(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
                            placeholder="e.g. @fasika_sol"
                          />
                        </div>
                      </div>

                      <h3 className="font-sans text-base font-bold text-slate-900 border-b border-slate-100 pb-3 pt-4">
                        {t.paymentMethod}
                      </h3>

                      <div className="grid gap-3 sm:grid-cols-3">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('cod')}
                          className={`flex flex-col items-center justify-center rounded-xl border p-4 text-center transition-all ${
                            paymentMethod === 'cod'
                              ? 'border-blue-600 bg-blue-50/50 text-blue-600'
                              : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <Truck className="mb-2 h-6 w-6" />
                          <span className="text-xs font-bold">{t.cashOnDelivery}</span>
                          <span className="mt-1 text-[9px] text-slate-400">
                            {lang === 'am' ? 'እቃውን ሲረከቡ ክፍያ' : 'Pay after check'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPaymentMethod('telebirr')}
                          className={`flex flex-col items-center justify-center rounded-xl border p-4 text-center transition-all ${
                            paymentMethod === 'telebirr'
                              ? 'border-blue-600 bg-blue-50/50 text-blue-600'
                              : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <CreditCard className="mb-2 h-6 w-6" />
                          <span className="text-xs font-bold">{t.telebirr}</span>
                          <span className="mt-1 text-[9px] text-slate-400">
                            {lang === 'am' ? 'ፈጣን የሞባይል ክፍያ' : 'Instant mobile wallet'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPaymentMethod('bank')}
                          className={`flex flex-col items-center justify-center rounded-xl border p-4 text-center transition-all ${
                            paymentMethod === 'bank'
                              ? 'border-blue-600 bg-blue-50/50 text-blue-600'
                              : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <Lock className="mb-2 h-6 w-6" />
                          <span className="text-xs font-bold">{t.bankTransfer}</span>
                          <span className="mt-1 text-[9px] text-slate-400">
                            {lang === 'am' ? 'CBE / አዋሽ የባንክ ሂሳብ' : 'CBE or Awash Transfer'}
                          </span>
                        </button>
                      </div>

                      {/* Interactive Payment Method Details */}
                      <AnimatePresence mode="wait">
                        {paymentMethod === 'telebirr' && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="rounded-2xl border border-blue-100 bg-blue-50/30 p-5 space-y-3.5"
                          >
                            <div className="flex items-center gap-2 text-blue-600 font-extrabold text-xs">
                              <CreditCard className="h-4 w-4" />
                              <span>{lang === 'am' ? 'የቴሌብር የክፍያ መመሪያ' : 'Telebirr Payment Instruction'}</span>
                            </div>
                            <div className="space-y-3 text-xs">
                              <p className="text-slate-600 leading-relaxed">
                                {lang === 'am'
                                  ? 'እባክዎ ከታች ያለውን የቴሌብር ስልክ ቁጥር በመጠቀም አጠቃላይ ክፍያውን ያስተላልፉ። ካስተላለፉ በኋላ ትዕዛዙን ያረጋግጡ። የደንበኛ አገልግሎታችን በ15 ደቂቃ ውስጥ ይደውልልዎታል።'
                                  : 'Please transfer the exact total amount via Telebirr to our verified account below. Once transferred, click confirm order. Our customer support will contact you within 15 minutes.'}
                              </p>
                              <div className="rounded-xl bg-white border border-blue-100/60 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
                                <div className="space-y-1">
                                  <span className="block text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                                    {lang === 'am' ? 'የቴሌብር ስልክ ቁጥር' : 'Telebirr Phone Number'}
                                  </span>
                                  <span className="block text-sm font-black text-[#2563EB] tracking-wider">{telebirrPhone}</span>
                                </div>
                                <div className="space-y-1 sm:text-right">
                                  <span className="block text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                                    {lang === 'am' ? 'የአካውንት ስም' : 'Account Name'}
                                  </span>
                                  <span className="block text-xs font-extrabold text-slate-800">H-MARKET</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {paymentMethod === 'bank' && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="rounded-2xl border border-slate-200/60 bg-slate-50/50 p-5 space-y-3.5"
                          >
                            <div className="flex items-center gap-2 text-slate-800 font-extrabold text-xs">
                              <Lock className="h-4 w-4 text-blue-600" />
                              <span>{lang === 'am' ? 'የባንክ ማስተላለፊያ መመሪያ' : 'Bank Transfer Instruction'}</span>
                            </div>
                            <div className="space-y-3 text-xs">
                              <p className="text-slate-600 leading-relaxed">
                                {lang === 'am'
                                  ? 'እባክዎ ክፍያውን ከታች ከተጠቀሱት የባንክ አካውንቶች በአንዱ ያስተላልፉ እና የደረሰኝ ማረጋገጫ በቴሌግራም @On838 ይላኩልን።'
                                  : 'Please wire the payment to any of our official corporate bank accounts below. Once transferred, send your receipt reference via Telegram to @On838.'}
                              </p>
                              <div className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-xl bg-white border border-slate-100 p-4 space-y-1 shadow-xs">
                                  <span className="block text-[9px] font-extrabold text-blue-600 uppercase tracking-wider">Commercial Bank of Ethiopia (CBE)</span>
                                  <span className="block text-xs font-black text-slate-800 tracking-widest">1000123456789</span>
                                  <span className="block text-[9px] text-slate-400 font-medium">Acc Name: H-Market Electronics</span>
                                </div>
                                <div className="rounded-xl bg-white border border-slate-100 p-4 space-y-1 shadow-xs">
                                  <span className="block text-[9px] font-extrabold text-amber-600 uppercase tracking-wider">Awash Bank</span>
                                  <span className="block text-xs font-black text-slate-800 tracking-widest">01320123456789</span>
                                  <span className="block text-[9px] text-slate-400 font-medium">Acc Name: H-Market Electronics</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="pt-4 border-t border-slate-100">
                        <button
                          type="submit"
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-xs font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 active:bg-blue-800"
                        >
                          <Check className="h-4.5 w-4.5 stroke-[3]" />
                          <span>{t.confirmOrder}</span>
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Summary column */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs h-fit space-y-4">
                    <h3 className="font-sans text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 uppercase tracking-wider">
                      {t.orderSummary}
                    </h3>

                    {/* Simple list of items */}
                    <div className="max-h-[220px] overflow-y-auto pr-2 divide-y divide-slate-100">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex justify-between py-2 text-xs">
                          <div className="flex-1 pr-4">
                            <span className="font-bold text-slate-800 line-clamp-1">{item.product.name}</span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">
                              Qty: {item.quantity}
                            </span>
                          </div>
                          <span className="font-semibold text-slate-900 self-center">
                            $
                            {(
                              (item.product.discount
                                ? item.product.price * (1 - item.product.discount / 100)
                                : item.product.price) * item.quantity
                            ).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-slate-100 pt-3 space-y-2 text-xs">
                      <div className="flex justify-between font-semibold text-slate-500">
                        <span>{t.subtotal}</span>
                        <span>
                          $
                          {cart
                            .reduce((sum, item) => {
                              const finalPrice = item.product.discount
                                ? item.product.price * (1 - item.product.discount / 100)
                                : item.product.price;
                              return sum + finalPrice * item.quantity;
                            }, 0)
                            .toLocaleString()}
                        </span>
                      </div>
                      {promoApplied && (
                        <div className="flex justify-between font-semibold text-emerald-600">
                          <span>{lang === 'am' ? 'ቅናሽ' : 'Promo discount'}</span>
                          <span>
                            -$
                            {(
                              cart.reduce((sum, item) => {
                                const finalPrice = item.product.discount
                                  ? item.product.price * (1 - item.product.discount / 100)
                                  : item.product.price;
                                return sum + finalPrice * item.quantity;
                              }, 0) * 0.1
                            ).toLocaleString()}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between font-extrabold text-slate-950 text-sm border-t border-slate-100 pt-3">
                        <span>{t.total}</span>
                        <span>
                          $
                          {(
                            cart.reduce((sum, item) => {
                              const finalPrice = item.product.discount
                                ? item.product.price * (1 - item.product.discount / 100)
                                : item.product.price;
                              return sum + finalPrice * item.quantity;
                            }, 0) * (promoApplied ? 0.9 : 1)
                          ).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              )}
            </motion.div>
          )}

          {/* MY ACCOUNT VIEW */}
          {currentView === 'account' && (
            <motion.div
              key="account"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 py-12 md:px-6"
            >
              {!isLoggedIn ? (
                <div className="py-6">
                  <AuthSection
                    lang={lang}
                    onAuthSuccess={handleAuthSuccess}
                    registeredUsers={registeredUsers}
                    onRegisterUser={handleRegisterUser}
                  />
                </div>
              ) : (
                <div className="grid gap-8 md:grid-cols-3">
                  {/* Left profile info & details card */}
                  <div className="space-y-6">
                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs text-center space-y-4">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 font-sans text-xl font-bold text-blue-600 uppercase">
                        {profile.name[0]}
                      </div>
                      <div>
                        <h3 className="font-sans text-base font-bold text-slate-900">{profile.name}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{profile.email}</p>
                      </div>

                      <div className="border-t border-slate-100 pt-4 text-left text-xs space-y-2.5">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-blue-600 shrink-0" />
                          <span className="font-medium text-slate-700">{profile.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Send className="h-4 w-4 text-blue-600 shrink-0" />
                          <span className="font-medium text-slate-700">{profile.telegram}</span>
                        </div>
                      </div>

                      <button
                        onClick={handleLogout}
                        className="mt-2 w-full rounded-xl bg-red-50 border border-red-100 py-2.5 text-xs font-bold text-red-600 hover:bg-red-100 active:scale-[0.98] transition-all"
                      >
                        {t.logout}
                      </button>
                    </div>

                  {/* Saved Addresses list */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
                    <h4 className="font-sans text-xs font-bold text-slate-900 uppercase tracking-wider">
                      {t.savedAddresses}
                    </h4>
                    <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                      {profile.addresses.map((addr, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 rounded-xl border border-slate-100 p-3 text-xs"
                        >
                          <MapPin className="mt-0.5 h-4 w-4 text-slate-400 shrink-0" />
                          <span className="text-slate-600 leading-relaxed">{addr}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Tab: Active Order History or Edit Profile / Admin Panel */}
                <div className="md:col-span-2 space-y-6">
                  {profile.role === 'admin' && (
                    <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                      <button
                        onClick={() => setActiveProfileTab('profile')}
                        className={`flex-1 rounded-lg py-2.5 text-xs font-bold transition-all ${
                          activeProfileTab === 'profile'
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        {lang === 'am' ? 'የግል መለያ ታሪክ' : 'Personal Profile History'}
                      </button>
                      <button
                        onClick={() => setActiveProfileTab('admin')}
                        className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-bold transition-all ${
                          activeProfileTab === 'admin'
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10'
                            : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{lang === 'am' ? 'የአድሚን መቆጣጠሪያ' : 'Admin Control Console'}</span>
                      </button>
                    </div>
                  )}

                  {activeProfileTab === 'profile' || profile.role !== 'admin' ? (
                    <>
                      {/* Order History */}
                      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
                        <h3 className="font-sans text-base font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
                          {t.orderHistory} ({orders.length})
                        </h3>

                        {orders.length === 0 ? (
                          <div className="py-12 text-center text-slate-400">
                            <ShieldCheck className="mx-auto mb-2 h-8 w-8 opacity-30 text-slate-500" />
                            <p className="text-xs">{t.noOrders}</p>
                          </div>
                        ) : (
                          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
                            {orders.map((ord) => (
                              <div key={ord.id} className="rounded-xl border border-slate-100 p-4 space-y-3 bg-slate-50/50">
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                  <div>
                                    <span className="text-xs font-bold text-slate-900">{ord.id}</span>
                                    <span className="text-[10px] text-slate-400 block sm:inline sm:ml-2">
                                      {ord.date}
                                    </span>
                                  </div>
                                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 capitalize">
                                    {ord.status}
                                  </span>
                                </div>

                                {/* Inner products of order */}
                                <div className="space-y-1.5 border-t border-slate-200/50 pt-2.5 text-xs text-slate-600">
                                  {ord.items.map((it) => (
                                    <div key={it.product.id} className="flex justify-between">
                                      <span>
                                        {it.product.name} (x{it.quantity})
                                      </span>
                                      <span>
                                        $
                                        {(
                                          (it.product.discount
                                            ? it.product.price * (1 - it.product.discount / 100)
                                            : it.product.price) * it.quantity
                                        ).toLocaleString()}
                                      </span>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex justify-between items-center border-t border-slate-200/50 pt-2.5 mt-1.5 font-bold text-xs text-slate-900">
                                  <span>{t.total}</span>
                                  <span>${ord.total.toLocaleString()}</span>
                                </div>

                                <div className="flex justify-end pt-2 border-t border-slate-100 mt-2">
                                  <button
                                    onClick={() => setSelectedPrintOrder(ord)}
                                    className="flex items-center gap-1.5 rounded-lg border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-700 transition-colors"
                                  >
                                    <Printer className="h-3.5 w-3.5 text-slate-500" />
                                    <span>{lang === 'am' ? 'ደረሰኝ አትም' : 'Print Receipt Slip'}</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Profile Edit panel */}
                      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
                        <h3 className="font-sans text-base font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
                          {lang === 'am' ? 'አካውንት ማስተካከያ' : 'Edit Account Details'}
                        </h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase">Name</label>
                            <input
                              type="text"
                              value={profile.name}
                              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:bg-white focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase">Email</label>
                            <input
                              type="email"
                              value={profile.email}
                              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:bg-white focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase">Phone</label>
                            <input
                              type="tel"
                              value={profile.phone}
                              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:bg-white focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase">Telegram</label>
                            <input
                              type="text"
                              value={profile.telegram}
                              onChange={(e) => setProfile({ ...profile, telegram: e.target.value })}
                              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:bg-white focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    /* ADMIN PANEL WORKSPACE */
                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
                        <div>
                          <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">H-Market Backoffice</span>
                          <h3 className="font-sans text-lg font-black text-slate-900">
                            {lang === 'am' ? 'የአስተዳዳሪ መቆጣጠሪያ ሰሌዳ' : 'Admin Control Dashboard'}
                          </h3>
                        </div>
                        
                        {/* Admin subtabs */}
                        <div className="flex flex-wrap gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100">
                          {(['stats', 'orders', 'products', 'users', 'settings'] as const).map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setAdminTab(tab)}
                              className={`rounded-lg px-3 py-1.5 text-[11px] font-bold capitalize transition-all ${
                                adminTab === tab
                                  ? 'bg-white text-blue-600 shadow-xs border border-slate-200/40'
                                  : 'text-slate-500 hover:text-slate-800'
                              }`}
                            >
                              {tab === 'stats' ? (lang === 'am' ? 'ባለሙያ መግለጫ' : 'Overview') :
                               tab === 'orders' ? (lang === 'am' ? 'ትዕዛዞች' : 'Orders') :
                               tab === 'products' ? (lang === 'am' ? 'ምርቶች' : 'Products') :
                               tab === 'users' ? (lang === 'am' ? 'ደንበኞች' : 'Users') :
                               (lang === 'am' ? 'ቅንብሮች' : 'Settings')}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* STATS VIEW */}
                      {adminTab === 'stats' && (
                        <div className="space-y-6">
                          {/* Bento Grid Stats */}
                          <div className="grid gap-4 sm:grid-cols-3">
                            <div className="rounded-xl border border-slate-100 bg-slate-50/40 p-4 space-y-1">
                              <span className="text-[10px] text-slate-400 font-extrabold uppercase">Total Sales Revenue</span>
                              <span className="block font-mono text-2xl font-black text-slate-900">
                                ${orders.reduce((sum, o) => o.status !== 'Cancelled' ? sum + o.total : sum, 0).toLocaleString()}
                              </span>
                              <span className="text-[10px] text-emerald-600 font-bold">● Active Sales Channels</span>
                            </div>
                            <div className="rounded-xl border border-slate-100 bg-slate-50/40 p-4 space-y-1">
                              <span className="text-[10px] text-slate-400 font-extrabold uppercase">Total Placed Orders</span>
                              <span className="block font-mono text-2xl font-black text-slate-900">
                                {orders.length}
                              </span>
                              <span className="text-[10px] text-blue-600 font-bold">
                                {orders.filter(o => o.status === 'Processing').length} Pending Fulfillment
                              </span>
                            </div>
                            <div className="rounded-xl border border-slate-100 bg-slate-50/40 p-4 space-y-1">
                              <span className="text-[10px] text-slate-400 font-extrabold uppercase">Registered Users</span>
                              <span className="block font-mono text-2xl font-black text-slate-900">
                                {registeredUsers.length}
                              </span>
                              <span className="text-[10px] text-indigo-600 font-bold">
                                {registeredUsers.filter(u => u.role === 'admin').length} Authorized Administrators
                              </span>
                            </div>
                          </div>

                          {/* Quick Sales Overview Progress target */}
                          <div className="rounded-xl border border-blue-50 bg-blue-50/30 p-4 space-y-2">
                            <div className="flex justify-between text-xs font-bold text-slate-700">
                              <span>Addis Ababa Sales Target (Q3 2026)</span>
                              <span>
                                ${(orders.reduce((sum, o) => o.status !== 'Cancelled' ? sum + o.total : sum, 0)).toLocaleString()} / $50,000
                              </span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                              <div 
                                className="h-full bg-blue-600 rounded-full transition-all duration-500" 
                                style={{ width: `${Math.min(100, (orders.reduce((sum, o) => o.status !== 'Cancelled' ? sum + o.total : sum, 0) / 50000) * 100)}%` }}
                              />
                            </div>
                            <p className="text-[10px] text-slate-400">
                              Based on genuine transactions and delivery statuses across Addis Ababa showrooms.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* ORDERS MANAGEMENT TAB */}
                      {adminTab === 'orders' && (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                            <span>Order Summary</span>
                            <span>Lifecycle Controls</span>
                          </div>

                          {orders.length === 0 ? (
                            <p className="py-6 text-center text-xs text-slate-400">No client orders recorded in system yet.</p>
                          ) : (
                            <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto pr-2 space-y-3">
                              {orders.map((ord, i) => (
                                <div key={ord.id} className="pt-3 first:pt-0 space-y-2">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <div className="flex items-center gap-2">
                                        <span className="font-mono text-xs font-black text-slate-800">{ord.id}</span>
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">
                                          {ord.paymentMethod === 'cod' ? 'Cash on Delivery' : ord.paymentMethod === 'telebirr' ? 'Telebirr' : 'Bank Transfer'}
                                        </span>
                                      </div>
                                      <p className="text-[10px] text-slate-400 mt-0.5">{ord.date} • {ord.fullName} ({ord.phone})</p>
                                    </div>
                                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                                      ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' :
                                      ord.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                      ord.status === 'Shipped' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                                    }`}>
                                      {ord.status}
                                    </span>
                                  </div>

                                  {/* Items list */}
                                  <div className="text-[10px] text-slate-500 pl-2 border-l-2 border-slate-100">
                                    {ord.items.map(it => (
                                      <span key={it.product.id} className="inline-block mr-3">
                                        {it.product.name} (x{it.quantity})
                                      </span>
                                    ))}
                                    <span className="font-extrabold text-slate-800 block mt-0.5">Total: ${ord.total.toLocaleString()}</span>
                                  </div>

                                  {/* Status controls */}
                                  <div className="flex gap-1.5 flex-wrap">
                                    {(['Processing', 'Shipped', 'Delivered', 'Cancelled'] as const).map(st => (
                                      <button
                                        key={st}
                                        onClick={() => {
                                          setOrders(prev => {
                                            const updated = [...prev];
                                            updated[i] = { ...updated[i], status: st };
                                            return updated;
                                          });
                                        }}
                                        className={`px-2 py-1 rounded-lg text-[9px] font-bold border transition-all ${
                                          ord.status === st
                                            ? 'bg-slate-800 text-white border-slate-800'
                                            : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                                        }`}
                                      >
                                        Set {st}
                                      </button>
                                    ))}
                                    <button
                                      type="button"
                                      onClick={() => setSelectedPrintOrder(ord)}
                                      className="px-2 py-1 rounded-lg text-[9px] font-bold border border-blue-100 text-[#2563EB] bg-blue-50/50 hover:bg-blue-100 transition-all flex items-center gap-1"
                                    >
                                      <Printer className="h-3 w-3" />
                                      <span>Print Slip</span>
                                    </button>
                                    <button
                                      onClick={() => {
                                        if (confirm("Delete this order permanently?")) {
                                          setOrders(prev => prev.filter((_, idx) => idx !== i));
                                        }
                                      }}
                                      className="ml-auto px-2 py-1 rounded-lg text-[9px] font-extrabold border border-red-200 text-red-600 hover:bg-red-50"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* USERS MANAGEMENT TAB */}
                      {adminTab === 'users' && (
                        <div className="space-y-4">
                          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                            Registered H-Market Accounts ({registeredUsers.length})
                          </div>
                          <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto pr-2 space-y-3">
                            {registeredUsers.map((user, idx) => (
                              <div key={idx} className="pt-3 first:pt-0 flex items-center justify-between">
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold text-slate-800">{user.name}</span>
                                    {user.role === 'admin' ? (
                                      <span className="text-[8px] font-extrabold px-2 py-0.5 rounded bg-blue-100 text-blue-700 uppercase tracking-wider">Admin</span>
                                    ) : (
                                      <span className="text-[8px] font-extrabold px-2 py-0.5 rounded bg-slate-100 text-slate-500 uppercase tracking-wider">User</span>
                                    )}
                                  </div>
                                  <p className="text-[10px] text-slate-400 font-medium">
                                    {user.email} • {user.phone} • Telegram: {user.telegram || 'None'}
                                  </p>
                                </div>
                                <div className="flex gap-1.5">
                                  <button
                                    onClick={() => {
                                      setRegisteredUsers(prev => {
                                        const updated = [...prev];
                                        updated[idx] = { 
                                          ...updated[idx], 
                                          role: updated[idx].role === 'admin' ? 'user' : 'admin' 
                                        };
                                        return updated;
                                      });
                                    }}
                                    className="px-2 py-1 rounded-lg text-[9px] font-bold border border-slate-200 text-slate-600 hover:bg-slate-50"
                                  >
                                    Toggle Role
                                  </button>
                                  {user.name !== 'Habtamu Abiyu' && (
                                    <button
                                      onClick={() => {
                                        if (confirm(`Remove account for ${user.name}?`)) {
                                          setRegisteredUsers(prev => prev.filter((_, id) => id !== idx));
                                        }
                                      }}
                                      className="px-2 py-1 rounded-lg text-[9px] font-extrabold border border-red-200 text-red-600 hover:bg-red-50"
                                    >
                                      Remove
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* PRODUCTS MANAGEMENT TAB */}
                      {adminTab === 'products' && (
                        <AdminProductManager
                          products={products}
                          onAddProduct={handleAddProduct}
                          onUpdateProduct={handleUpdateProduct}
                          onDeleteProduct={handleDeleteProduct}
                          lang={lang}
                        />
                      )}

                      {/* STORE SETTINGS CONFIG TAB */}
                      {adminTab === 'settings' && (
                        <div className="space-y-4">
                          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-100">
                            Custom Shop Configurations
                          </div>
                          
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                              <label className="text-[10px] font-bold text-slate-500 uppercase">Telebirr Wallet Phone Number</label>
                              <input
                                type="text"
                                value={telebirrPhone}
                                onChange={(e) => setTelebirrPhone(e.target.value)}
                                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 font-mono focus:bg-white focus:outline-none"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] font-bold text-slate-500 uppercase">Hotline Phone Number</label>
                              <input
                                type="text"
                                value={hotlinePhone}
                                onChange={(e) => setHotlinePhone(e.target.value)}
                                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 font-mono focus:bg-white focus:outline-none"
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className="text-[10px] font-bold text-slate-500 uppercase">Main Showroom Location Address</label>
                              <input
                                type="text"
                                value={showroomAddr}
                                onChange={(e) => setShowroomAddr(e.target.value)}
                                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:bg-white focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 space-y-1">
                            <span className="block text-[10px] font-extrabold text-blue-600 uppercase">Interactive Live Synchronization</span>
                            <p className="text-[11px] text-slate-500 leading-relaxed">
                              Changes made here are synchronized and updated across all sections instantly (including the Footer contacts, Checkout payment cards, maps, and system-wide hotlines).
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

              </div>
              )}
            </motion.div>
          )}

          {/* FAQS VIEW */}
          {currentView === 'faq' && (
            <motion.div
              key="faq"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-4xl px-4 py-12 md:px-6"
            >
              <h2 className="font-sans text-xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6">
                {t.faq}
              </h2>

              <div className="space-y-4">
                {FAQS.map((faq, i) => (
                  <details
                    key={i}
                    className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-xs [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex cursor-pointer items-center justify-between gap-1.5 focus:outline-none">
                      <h3 className="font-sans text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {lang === 'am' ? faq.qAm : faq.qEn}
                      </h3>
                      <span className="shrink-0 rounded-full bg-slate-100 p-1.5 text-slate-500 group-open:rotate-180 transition-transform">
                        <ChevronRight className="h-4 w-4" />
                      </span>
                    </summary>
                    <p className="mt-4 text-xs leading-relaxed text-slate-600 border-t border-slate-100/60 pt-3">
                      {lang === 'am' ? faq.aAm : faq.aEn}
                    </p>
                  </details>
                ))}
              </div>
            </motion.div>
          )}

          {/* ABOUT US VIEW */}
          {currentView === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-4xl px-4 py-12 md:px-6 space-y-10"
            >
              <h2 className="font-sans text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                {t.aboutUs}
              </h2>

              {/* Story */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 md:p-8 shadow-xs space-y-4">
                <h3 className="font-sans text-base font-bold text-slate-900 flex items-center gap-2">
                  <Award className="h-5 w-5 text-blue-600" />
                  <span>{t.ourStory}</span>
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {lang === 'am'
                    ? 'H-Market Electronics የተመሰረተው በኢትዮጵያ ውስጥ ታማኝ እና ኦሪጅናል የኤሌክትሮኒክስ ምርቶችን በአስተማማኝ ዋጋ እና ሙሉ ዋስትና ለደንበኞች ለማቅረብ ነው። ባለፉት ዓመታት ጥራት ላይ ትኩረት በማድረግ፣ በአዲስ አበባ ፈጣን የማድረሻ አገልግሎት በመስጠት እና የደንበኞችን እምነት በማትረፍ ግንባር ቀደም መደብር መሆን ችለናል።'
                    : 'H-Market Electronics was established to solve the trust deficit in the Ethiopian electronics landscape. By pairing genuine products with certified warranties and express 2-hour doorstep deliveries inside Addis Ababa, we have grown to be the most trusted name in premium tech.'}
                </p>
              </div>

              {/* Mission */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 md:p-8 shadow-xs space-y-4">
                <h3 className="font-sans text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-blue-600" />
                  <span>{t.ourMission}</span>
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {lang === 'am'
                    ? 'ዋና ራዕያችን ዘመናዊ እና ጥራት ያላቸውን ላፕቶፖች፣ ስልኮች እና የኤሌክትሮኒክስ መለዋወጫዎችን እያንዳንዱ ደንበኛ ያለምንም ስጋት እንዲያገኝ ማስቻል ነው። የደንበኞችን ፍላጎት በተሻለ ሁኔታ ማርካት እና ዘመናዊ ቴክኖሎጂን ከፈጣን አገልግሎት ጋር ማጣመር ዋነኛ ተልዕኳችን ነው።'
                    : 'Our mission is to empower everyone in Ethiopia with access to state-of-the-art consumer tech. We break boundaries by ensuring secure payment options, detailed brand verification, and a standard support line open 24/7.'}
                </p>
              </div>

              {/* Why Choose Us */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6 md:p-8 shadow-xs space-y-4">
                <h3 className="font-sans text-base font-bold text-slate-900">
                  {t.whyChooseUs}
                </h3>
                <div className="grid gap-4 sm:grid-cols-3 text-xs">
                  <div className="rounded-xl bg-slate-50 p-4 space-y-2">
                    <h4 className="font-bold text-slate-900">{lang === 'am' ? 'ኦሪጅናል ምርቶች ብቻ' : '100% Original Brands'}</h4>
                    <p className="text-slate-500 leading-relaxed">
                      {lang === 'am' ? 'ሁሉም ምርቶቻችን በቀጥታ ከታወቁ አምራቾች የመጡ እና የተረጋገጡ ናቸው።' : 'We import directly from trusted distributors with direct brand verification.'}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-4 space-y-2">
                    <h4 className="font-bold text-slate-900">{lang === 'am' ? 'የ 1-2 ሰዓት ማድረሻ' : '1-2 Hour Doorstep Delivery'}</h4>
                    <p className="text-slate-500 leading-relaxed">
                      {lang === 'am' ? 'በአዲስ አበባ ውስጥ ያዘዙትን እቃ ከ 2 ሰዓት ባልበለጠ ጊዜ ውስጥ እጅዎ እናስገባለን።' : 'Our local fleet ensures lightning fast shipping in Addis Ababa.'}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-4 space-y-2">
                    <h4 className="font-bold text-slate-900">{lang === 'am' ? 'ሙሉ የዋስትና ሰርተፍኬት' : 'Certified Warranty Coverage'}</h4>
                    <p className="text-slate-500 leading-relaxed">
                      {lang === 'am' ? 'የተሟላ የዋስትና ሰነድ እና ከሽያጭ በኋላ አስተማማኝ ድጋፍ እንሰጣለን።' : 'We honor robust warranties and exchange policies with hassle-free support.'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* CONTACT US VIEW */}
          {currentView === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 py-12 md:px-6"
            >
              <div className="grid gap-8 md:grid-cols-2">
                {/* Form entry */}
                <div className="rounded-2xl border border-slate-100 bg-white p-6 md:p-8 shadow-xs space-y-6">
                  <div>
                    <h2 className="font-sans text-xl font-bold text-slate-900">{t.contactUs}</h2>
                    <p className="text-xs text-slate-500 mt-1">
                      {lang === 'am' ? 'ማንኛውንም ጥያቄ ወይም መልእክት እዚህ ይላኩልን፤ ፈጣን ምላሽ እንሰጣለን።' : 'Send us a message below and we will get back to you shortly.'}
                    </p>
                  </div>

                  {contactSubmitted ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center text-emerald-600">
                      <Check className="mb-2 h-12 w-12 rounded-full bg-emerald-100 p-2" />
                      <h4 className="text-sm font-bold">{lang === 'am' ? 'መልእክትዎ በተሳካ ሁኔታ ተልኳል!' : 'Message Sent Successfully!'}</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        {lang === 'am' ? 'ስላነጋገሩን እናመሰግናለን፤ በቅርቡ እንመልስልዎታለን።' : 'Thank you! Our representative will reach you soon.'}
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!contactName.trim() || !contactMessage.trim()) return;
                        setContactSubmitted(true);
                        setTimeout(() => {
                          setContactSubmitted(false);
                          setContactName('');
                          setContactEmail('');
                          setContactMessage('');
                        }, 3500);
                      }}
                      className="space-y-4 text-xs"
                    >
                      <div>
                        <label className="font-bold text-slate-500 uppercase">{t.fullName} *</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
                          placeholder="e.g. Fasika Solomon"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-500 uppercase">Email Address</label>
                        <input
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none"
                          placeholder="e.g. fasika@gmail.com"
                        />
                      </div>
                      <div>
                        <label className="font-bold text-slate-500 uppercase">Message *</label>
                        <textarea
                          required
                          rows={4}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-800 focus:border-blue-500 focus:bg-white focus:outline-none resize-none"
                          placeholder={lang === 'am' ? 'እዚህ መልእክትዎን ይጻፉ...' : 'Type your inquiries here...'}
                        />
                      </div>
                      <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 py-3.5 text-xs font-bold text-white transition-colors hover:bg-blue-700 active:bg-blue-800"
                      >
                        <Send className="h-4 w-4" />
                        <span>{lang === 'am' ? 'መልእክት ላክ' : 'Send Message'}</span>
                      </button>
                    </form>
                  )}
                </div>

                {/* Logistics details, Map representations & quick hotlines */}
                <div className="space-y-6">
                  {/* Quick Card info */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
                    <h3 className="font-sans text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 uppercase tracking-wider">
                      {lang === 'am' ? 'ቀጥታ መገናኛዎች' : 'Quick Contacts'}
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2 text-xs">
                      <div className="rounded-xl bg-slate-50 p-4 space-y-2">
                        <Phone className="h-5 w-5 text-blue-600" />
                        <h4 className="font-bold text-slate-900">{lang === 'am' ? 'ስልክ ቁጥር' : 'Call Support'}</h4>
                        <p className="text-slate-500 font-medium">+251 938 680 030</p>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-4 space-y-2">
                        <Send className="h-5 w-5 text-blue-400" />
                        <h4 className="font-bold text-slate-900">Telegram Direct</h4>
                        <a
                          href="https://t.me/On838"
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 font-bold hover:underline"
                        >
                          @On838
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Simulated Map Visualizer to satisfy premium standards and sitemap specification */}
                  <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs p-4">
                    <h4 className="font-sans text-xs font-bold text-slate-900 mb-3 uppercase tracking-wider">
                      {lang === 'am' ? 'ሱቃችን አድራሻ' : 'Showroom Address'}
                    </h4>
                    <div className="relative h-60 w-full rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center border border-slate-100">
                      {/* Grid representation */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:24px_24px] opacity-60" />
                      
                      {/* Simulated Bole map artwork */}
                      <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
                        <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Bole Subcity Layout</span>
                        <div className="w-full flex justify-between">
                          <span className="h-1.5 bg-slate-300 rounded-full w-24 block" />
                          <span className="h-1.5 bg-slate-300 rounded-full w-12 block" />
                        </div>
                      </div>

                      <div className="relative flex flex-col items-center text-center space-y-2 z-10">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600 animate-bounce">
                          <MapPin className="h-5.5 w-5.5 fill-red-600" />
                        </div>
                        <div>
                          <h4 className="font-sans text-xs font-extrabold text-slate-900">H-Market Showroom</h4>
                          <p className="text-[10px] text-slate-500 font-medium">{showroomAddr}, Addis Ababa, Ethiopia</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* POLICIES VIEW */}
          {currentView === 'policies' && (
            <motion.div
              key="policies"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-4xl px-4 py-12 md:px-6 space-y-8"
            >
              <h2 className="font-sans text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                {t.policies}
              </h2>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
                <h3 className="font-sans text-base font-bold text-slate-900">{lang === 'am' ? 'የዋስትና ፖሊሲ (Warranty Policy)' : 'Warranty Policy'}</h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {lang === 'am'
                    ? 'በH-Market የሚገዙ ሁሉም እቃዎች እንደየብራንዳቸው ከ 1 እስከ 2 ዓመት ዋስትና አላቸው። ዋስትናው አምራች-ነክ የሆኑ የውስጥ የቴክኒክ ብልሽቶችን ብቻ የሚሸፍን ሲሆን፣ በውሃ ወይም በመውደቅ የሚደርሱ አደጋዎችን አይጨምርም።'
                    : 'All electronic items purchased from H-Market carry a robust brand warranty ranging from 1 to 2 years. This covers motherboard or processor failures under typical operating conditions.'}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
                <h3 className="font-sans text-base font-bold text-slate-900">{lang === 'am' ? 'የመለዋወጥ እና የገንዘብ ተመላሽ ፖሊሲ (Return & Refund)' : 'Return & Refund Policy'}</h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {lang === 'am'
                    ? 'የገዙት እቃ ላይ ያላሰቡት የቴክኒክ ችግር ካጋጠመዎት ከተረከቡበት ቀን ጀምሮ ባሉት 3 ቀናት ውስጥ ኦሪጅናል ማሸጊያውን ሳይቀይሩ በማምጣት ምርቱን መቀየር ወይም የገንዘብ ተመላሽ ማግኘት ይችላሉ።'
                    : 'We offer a hassle-free 3-day exchange or refund window for any factory defects. The product must be returned with its original undamaged packaging and retail invoice.'}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
                <h3 className="font-sans text-base font-bold text-slate-900">{lang === 'am' ? 'የግላዊነት ደህንነት (Privacy Policy)' : 'Privacy Policy'}</h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {lang === 'am'
                    ? 'የደንበኞቻችንን ስልክ፣ ስምና አድራሻ ትዕዛዝ ለማድረስ እና ለማረጋገጥ ብቻ የምንጠቀምበት ሲሆን ለሶስተኛ ወገን በፍጹም አናጋራም። የእርስዎ መረጃ በእኛ ዘንድ 100% የተጠበቀ ነው።'
                    : 'We value your data privacy. Any delivery addresses, phone credentials, or email data registered in this workspace are strictly guarded and never sold to third parties.'}
                </p>
              </div>
            </motion.div>
          )}

          {/* TODAY'S DEALS VIEW */}
          {currentView === 'deals' && (
            <motion.div
              key="deals"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-7xl px-4 py-12 md:px-6"
            >
              <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 mb-8">
                <span className="rounded-full bg-red-100 px-3 py-1 text-[10px] font-black text-red-600 uppercase tracking-widest w-fit">
                  {lang === 'am' ? 'የተገደቡ ትዕዛዞች' : 'HOT DEALS DECREASING SOON'}
                </span>
                <h2 className="font-sans text-xl font-bold text-slate-900">
                  {t.deals}
                </h2>
                <p className="text-xs text-slate-500">
                  {lang === 'am' ? 'የዛሬ ልዩ የቅናሽ ዋጋዎች የተዘጋጁባቸው የኤሌክትሮኒክስ ምርቶች ዝርዝር' : 'Exclusive discounts with reduced rates for this week only'}
                </p>
              </div>

              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
                {products.filter((p) => p.discount).map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    lang={lang}
                    onViewDetails={(prod) => {
                      setSelectedProduct(prod);
                      setIsDetailModalOpen(true);
                    }}
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={handleToggleWishlist}
                    isWishlisted={wishlist.some((w) => w.id === p.id)}
                  />
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer component */}
      <Footer
        lang={lang}
        onSetView={(v) => {
          setView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectCategory={setSelectedCategory}
        hotlinePhone={hotlinePhone}
        telebirrPhone={telebirrPhone}
        showroomAddr={showroomAddr}
      />

      {/* Product Detail Overlay modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        lang={lang}
        onAddToCart={(prod) => {
          handleAddToCart(prod);
          setIsDetailModalOpen(false);
        }}
        onBuyNow={(prod) => {
          handleAddToCart(prod);
          setIsDetailModalOpen(false);
          setView('cart');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        reviews={reviews}
        onAddReview={handleAddReview}
      />

      {/* Payment Slip / Invoice Modal */}
      {selectedPrintOrder && (
        <PaymentSlip
          order={selectedPrintOrder}
          onClose={() => setSelectedPrintOrder(null)}
          lang={lang}
        />
      )}

    </div>
  );
}
