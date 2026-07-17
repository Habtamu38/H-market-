import { Product } from './types';

export const CATEGORIES = [
  { id: 'Laptops', nameEn: 'Laptops', nameAm: 'ላፕቶፖች', icon: 'Laptop' },
  { id: 'Smartphones', nameEn: 'Smartphones', nameAm: 'ስማርት ስልኮች', icon: 'Smartphone' },
  { id: 'Smart Watches', nameEn: 'Smart Watches', nameAm: 'ስማርት ሰዓቶች', icon: 'Watch' },
  { id: 'Headphones', nameEn: 'Headphones', nameAm: 'ጆሮ ማዳመጫዎች', icon: 'Headphones' },
  { id: 'Cameras', nameEn: 'Cameras', nameAm: 'ካሜራዎች', icon: 'Camera' },
  { id: 'Gaming', nameEn: 'Gaming', nameAm: 'ጌሚንግ', icon: 'Gamepad2' },
  { id: 'TVs', nameEn: 'TVs', nameAm: 'ቲቪዎች', icon: 'Tv' },
  { id: 'Speakers', nameEn: 'Speakers', nameAm: 'ስፒከሮች', icon: 'Volume2' },
  { id: 'Accessories', nameEn: 'Accessories', nameAm: 'አክሰሰሪዎች', icon: 'Keyboard' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'lap-01',
    name: 'MacBook Pro 16" M3 Max',
    price: 3499,
    rating: 4.9,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    category: 'Laptops',
    description: 'The ultimate professional laptop. Supercharged by the M3 Max chip, offering extreme performance for demanding tasks like 3D rendering and video editing, combined with a mind-blowing 22 hours of battery life.',
    specifications: {
      'Processor': 'Apple M3 Max (16-Core CPU, 40-Core GPU)',
      'Memory': '48GB Unified RAM',
      'Storage': '1TB Superfast SSD',
      'Display': '16.2" Liquid Retina XDR (3024x1964) 120Hz ProMotion',
      'Battery': 'Up to 22 Hours, 140W USB-C charger',
      'Operating System': 'macOS Sonoma'
    },
    stockStatus: 'In Stock',
    stockCount: 15,
    warranty: '2 Years International Warranty',
    delivery: 'Free Express Delivery in Addis Ababa (1-2 Hours)',
    isBestSeller: true
  },
  {
    id: 'lap-02',
    name: 'ASUS ROG Zephyrus G14 Gaming Laptop',
    price: 1899,
    rating: 4.7,
    reviewsCount: 82,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80',
    category: 'Laptops',
    description: 'Incredible power in a compact 14-inch chassis. Features the latest AMD Ryzen 9 processor and NVIDIA RTX 4070 graphics for butter-smooth high frame rate gaming and content creation on-the-go.',
    specifications: {
      'Processor': 'AMD Ryzen 9 8945HS (8 Cores, 16 Threads)',
      'Graphics': 'NVIDIA GeForce RTX 4070 (8GB GDDR6)',
      'Memory': '32GB DDR5 Dual Channel',
      'Storage': '1TB PCIe Gen4 NVMe SSD',
      'Display': '14" ROG Nebula OLED QHD+ (2560x1600) 120Hz',
      'Weight': '1.50 kg (3.31 lbs)'
    },
    stockStatus: 'Low Stock',
    stockCount: 3,
    warranty: '1 Year H-Market Warranty',
    delivery: 'Free delivery in Addis Ababa next-day',
    isNew: true,
    discount: 10
  },
  {
    id: 'phone-01',
    name: 'iPhone 15 Pro Max',
    price: 1199,
    rating: 4.8,
    reviewsCount: 245,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80',
    category: 'Smartphones',
    description: 'Forged in titanium. Features the groundbreaking A17 Pro chip, a customizable Action button, the most powerful iPhone camera system ever, and a USB-C connector with USB 3 speeds.',
    specifications: {
      'Processor': 'A17 Pro chip with 6-core GPU',
      'Camera': '48MP Main | 12MP Ultra Wide | 12MP 5x Telephoto',
      'Storage': '256GB NVMe Storage',
      'Display': '6.7" Super Retina XDR OLED with Always-On & ProMotion',
      'Battery': 'All-day battery life (Up to 29 hours video playback)',
      'Build': 'Titanium design with Ceramic Shield front'
    },
    stockStatus: 'In Stock',
    stockCount: 28,
    warranty: '1 Year Apple Warranty',
    delivery: 'Free delivery in Addis Ababa within 2 Hours',
    isBestSeller: true
  },
  {
    id: 'phone-02',
    name: 'Samsung Galaxy S24 Ultra',
    price: 1299,
    rating: 4.9,
    reviewsCount: 198,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80',
    category: 'Smartphones',
    description: 'Welcome to the era of mobile AI. With Galaxy S24 Ultra, unleash whole new levels of creativity, productivity, and possibility starting with the most important device in your life: your smartphone.',
    specifications: {
      'Processor': 'Snapdragon 8 Gen 3 for Galaxy',
      'Camera': '200MP Main | 50MP Periscope 5x | 12MP Ultra-wide',
      'Memory': '12GB LPDDR5X RAM',
      'Storage': '512GB Storage',
      'Display': '6.8" Dynamic AMOLED 2X QHD+ (120Hz, 2600 nits)',
      'S-Pen': 'Built-in S-Pen included'
    },
    stockStatus: 'In Stock',
    stockCount: 22,
    warranty: '2 Years Samsung Authorized Warranty',
    delivery: 'Free delivery in Addis Ababa within 2 Hours',
    isNew: true,
    discount: 5
  },
  {
    id: 'watch-01',
    name: 'Apple Watch Ultra 2',
    price: 799,
    rating: 4.8,
    reviewsCount: 76,
    image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&auto=format&fit=crop&q=80',
    category: 'Smart Watches',
    description: 'The ultimate sports and adventure watch is now even more capable. Featuring the all-new S9 SiP. A magical new way to use your watch without touching the screen. The brightest display Apple has ever made.',
    specifications: {
      'Case': '49mm Aerospace-grade Titanium Case',
      'Display': 'Always-On Retina display, up to 3000 nits brightness',
      'Battery Life': 'Up to 36 hours (72 hours in Low Power Mode)',
      'Water Resistance': 'Water resistant to 100m, certified for recreational diving',
      'Sensors': 'Blood Oxygen, ECG, Temperature sensing, Dual-frequency GPS'
    },
    stockStatus: 'In Stock',
    stockCount: 12,
    warranty: '1 Year Apple Warranty',
    delivery: 'Free delivery in Addis Ababa next-day',
    isNew: true
  },
  {
    id: 'watch-02',
    name: 'Samsung Galaxy Watch 6 Classic',
    price: 349,
    rating: 4.6,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80',
    category: 'Smart Watches',
    description: 'Bring back the classic rotating bezel! A larger, vibrant screen, advanced health tracking (including sleep analysis, ECG, body composition), and high-durability sapphire crystal display.',
    specifications: {
      'Size': '47mm Titanium/Stainless Steel Case',
      'Display': '1.5" Super AMOLED with rotating bezel',
      'OS': 'Wear OS Powered by Samsung',
      'Battery': 'Up to 40 Hours with fast wireless charging',
      'Health Tracker': 'HR, SpO2, Sleep coaching, Blood Pressure'
    },
    stockStatus: 'In Stock',
    stockCount: 18,
    warranty: '1 Year Samsung Warranty',
    delivery: 'Same-day delivery in Addis Ababa',
    discount: 15
  },
  {
    id: 'head-01',
    name: 'Sony WH-1000XM5 Noise Canceling Headphones',
    price: 398,
    rating: 4.9,
    reviewsCount: 312,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    category: 'Headphones',
    description: 'Industry-leading noise cancellation supercharged by two processors controlling eight microphones. Exquisite sound quality with High-Resolution Audio, crystal-clear hands-free calling, and up to 30 hours of battery life.',
    specifications: {
      'Noise Cancellation': 'Dual Processor Industry-Leading ANC',
      'Driver Unit': '30mm specially designed driver unit',
      'Battery': 'Up to 30 hours battery life (38 hours with ANC off)',
      'Connectivity': 'Bluetooth 5.2, Multipoint connection',
      'Codecs': 'LDAC, AAC, SBC'
    },
    stockStatus: 'In Stock',
    stockCount: 40,
    warranty: '1 Year Sony Warranty',
    delivery: 'Free delivery in Addis Ababa in 2 hours',
    isBestSeller: true
  },
  {
    id: 'head-02',
    name: 'Apple AirPods Max',
    price: 549,
    rating: 4.7,
    reviewsCount: 184,
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80',
    category: 'Headphones',
    description: 'A perfect balance of exhilarating high-fidelity audio and the effortless magic of AirPods. The ultimate over-ear personal listening experience, engineered for comfort and acoustic excellence.',
    specifications: {
      'Driver': 'Apple-designed dynamic driver',
      'ANC': 'Active Noise Cancellation and Transparency Mode',
      'Audio Technology': 'Spatial Audio with dynamic head tracking',
      'Battery': 'Up to 20 hours with ANC & Spatial Audio enabled',
      'Case': 'Smart Case preserves battery in ultra-low-power state'
    },
    stockStatus: 'In Stock',
    stockCount: 8,
    warranty: '1 Year Apple Warranty',
    delivery: 'Free delivery in Addis Ababa in 2 hours',
    discount: 8
  },
  {
    id: 'cam-01',
    name: 'Sony Alpha 7 IV Mirrorless Camera',
    price: 2499,
    rating: 4.9,
    reviewsCount: 63,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80',
    category: 'Cameras',
    description: 'An all-around champion. Combining a 33MP Exmor R CMOS sensor, advanced BIONZ XR processing engine, 4K 60p 10-bit video recording, and state-of-the-art Real-time Eye Autofocus for human, animal, and bird tracking.',
    specifications: {
      'Sensor': '33 Megapixel Full-Frame Back-Illuminated Exmor R CMOS',
      'Processor': 'BIONZ XR High-Speed Image Processor',
      'Autofocus': '759 phase-detection points, 94% coverage',
      'Video': '4K 60p in Super35, 4K 30p full-frame oversampled from 7K',
      'Stabilization': '5-axis in-body image stabilization (up to 5.5 stops)'
    },
    stockStatus: 'In Stock',
    stockCount: 5,
    warranty: '1 Year Sony Warranty',
    delivery: 'Hand-delivered with high safety packaging',
    isNew: true
  },
  {
    id: 'game-01',
    name: 'PlayStation 5 Slim Console',
    price: 499,
    rating: 4.8,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&auto=format&fit=crop&q=80',
    category: 'Gaming',
    description: 'Experience lightning-fast loading with an ultra-high-speed SSD, deeper immersion with support for haptic feedback, adaptive triggers, and 3D Audio, and an all-new generation of incredible PlayStation games.',
    specifications: {
      'Storage': '1TB Custom High-Speed SSD',
      'Graphics Engine': 'AMD Radeon RDNA 2-based graphics engine (Ray Tracing)',
      'Processor': 'AMD Ryzen Zen 2 (8 Cores, 16 Threads @ 3.5GHz)',
      'Resolution': 'Support for 4K 120Hz, 8K TVs, and VRR',
      'Includes': 'DualSense Wireless Controller, Astro\'s Playroom game pre-installed'
    },
    stockStatus: 'In Stock',
    stockCount: 35,
    warranty: '1 Year Sony International Warranty',
    delivery: 'Free delivery in Addis Ababa in 2 hours',
    isBestSeller: true
  },
  {
    id: 'game-02',
    name: 'Nintendo Switch OLED Model',
    price: 349,
    rating: 4.7,
    reviewsCount: 154,
    image: 'https://images.unsplash.com/photo-1595163668413-f3519bd373ac?w=600&auto=format&fit=crop&q=80',
    category: 'Gaming',
    description: 'Play at home on the TV or on-the-go with a vibrant 7-inch OLED screen. Features a wide adjustable stand, a dock with a wired LAN port, 64 GB of internal storage, and enhanced audio.',
    specifications: {
      'Display': '7.0-inch OLED Touchscreen (1280x720)',
      'Storage': '64 GB internal storage (expandable up to 2TB via MicroSD)',
      'Modes': 'TV Mode, Tabletop Mode, Handheld Mode',
      'Battery': 'Approx. 4.5 to 9 hours depending on the game',
      'Controllers': 'Includes Neon Red and Neon Blue Joy-Con'
    },
    stockStatus: 'In Stock',
    stockCount: 14,
    warranty: '1 Year H-Market Warranty',
    delivery: 'Free delivery next-day',
    discount: 12
  },
  {
    id: 'tv-01',
    name: 'LG C3 65" 4K Smart OLED evo TV',
    price: 1599,
    rating: 4.9,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&auto=format&fit=crop&q=80',
    category: 'TVs',
    description: 'The pinnacle of brightness and picture quality. LG OLED evo is powered by the a9 AI Processor Gen6 for exceptional picture and performance. Brightness Booster Max delivers an even brighter display.',
    specifications: {
      'Display Tech': 'OLED evo (Self-lighting pixels)',
      'Processor': 'a9 AI Processor Gen6 4K',
      'Gaming Features': '0.1ms response time, G-Sync, FreeSync, 4x HDMI 2.1',
      'Smart TV': 'webOS 23 with Magic Remote',
      'Audio': '9.1.2 Virtual Surround Sound, Dolby Atmos, DTS:X'
    },
    stockStatus: 'Low Stock',
    stockCount: 2,
    warranty: '2 Years LG Authorized Warranty',
    delivery: 'Special heavy delivery handling (Free installation support)',
    isBestSeller: true,
    discount: 5
  },
  {
    id: 'speaker-01',
    name: 'JBL Boombox 3 Wi-Fi Speaker',
    price: 549,
    rating: 4.8,
    reviewsCount: 110,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80',
    category: 'Speakers',
    description: 'Massive sound. Anywhere. JBL Original Pro Sound with deep, pounding bass. Stream high-quality music over Wi-Fi or Bluetooth, with a battery life of up to 24 hours of playtime and a waterproof, dustproof design.',
    specifications: {
      'Sound Output': '180W (AC mode) | 136W (Battery mode)',
      'Waterproof Rating': 'IP67 Waterproof and Dustproof',
      'Battery': 'Up to 24 Hours battery, built-in Powerbank',
      'Wireless': 'Wi-Fi 6, Bluetooth 5.3, AirPlay, Chromecast built-in',
      'Weight': '6.7 kg'
    },
    stockStatus: 'In Stock',
    stockCount: 16,
    warranty: '1 Year JBL Authorized Warranty',
    delivery: 'Free delivery next-day in Addis Ababa'
  },
  {
    id: 'acc-01',
    name: 'Logitech MX Master 3S Wireless Mouse',
    price: 99,
    rating: 4.9,
    reviewsCount: 450,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80',
    category: 'Accessories',
    description: 'The iconic ergonomic mouse masterfully remastered. Featuring Quiet Clicks and an 8,000 DPI track-anywhere sensor that works even on glass. Superfast MagSpeed magnetic scrolling wheel.',
    specifications: {
      'Sensor': '8,000 DPI Darkfield high precision sensor',
      'Clicks': 'Quiet Click technology (90% less noise)',
      'Scrolling': 'MagSpeed electromagnetic scrolling wheel (1000 lines/sec)',
      'Battery': 'Rechargeable Li-Po (500 mAh) - Up to 70 days on a full charge',
      'Connectivity': 'Logi Bolt USB Receiver, Bluetooth Low Energy'
    },
    stockStatus: 'In Stock',
    stockCount: 60,
    warranty: '1 Year Logitech Warranty',
    delivery: 'Next-day delivery in Addis Ababa',
    isBestSeller: true
  },
  {
    id: 'acc-02',
    name: 'Keychron Q1 Pro Mechanical Keyboard',
    price: 199,
    rating: 4.8,
    reviewsCount: 52,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
    category: 'Accessories',
    description: 'A fully customizable metal mechanical keyboard. With a full CNC aluminum body, double-gasket design, QMK/VIA support, hot-swappable switches, and Bluetooth 5.1 wireless connectivity.',
    specifications: {
      'Body Material': 'Full CNC machined anodized aluminum',
      'Layout': '75% Layout',
      'Connectivity': 'Bluetooth 5.1 & Type-C Wired',
      'Switches': 'Keychron K Pro Banana/Red/Brown Hot-swappable',
      'Keycaps': 'Double-shot KSA PBT keycaps'
    },
    stockStatus: 'In Stock',
    stockCount: 11,
    warranty: '1 Year H-Market Warranty',
    delivery: 'Next-day delivery in Addis Ababa',
    isNew: true
  }
];

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    productId: 'phone-01',
    author: 'Abebe Kebede',
    rating: 5,
    comment: 'The iPhone 15 Pro Max is incredibly fast. Delivery took only 1.5 hours in Addis Ababa! High-quality and genuine service.',
    date: '2026-06-15'
  },
  {
    id: 'rev-2',
    productId: 'lap-01',
    author: 'Fasika Solomon',
    rating: 5,
    comment: 'Using this M3 Max for video editing is a dream. No stutter, superb battery life, and H-Market even gave me a free laptop bag! 10/10 recommended.',
    date: '2026-07-02'
  },
  {
    id: 'rev-3',
    productId: 'phone-02',
    author: 'Dawit Getachew',
    rating: 5,
    comment: 'Samsung Galaxy S24 Ultra is excellent. AI translation works great. Customer support at Telegram @On838 was super active and answered all my questions!',
    date: '2026-07-10'
  },
  {
    id: 'rev-4',
    productId: 'game-01',
    author: 'Selam Hailu',
    rating: 5,
    comment: 'This PS5 Slim is beautiful. Tested it with Spiderman 2 and it runs incredibly smoothly. Honest seller, great warranty packaging.',
    date: '2026-07-14'
  }
];

export const FAQS = [
  {
    qEn: 'How can I place an order?',
    qAm: 'እንዴት ማዘዝ እችላለሁ?',
    aEn: 'You can choose any product, click "Add to Cart", and proceed to checkout. Alternatively, you can directly contact our team via Telegram @On838 or call us to order over the phone.',
    aAm: 'የሚፈልጉትን ምርት መርጠው "ጋሪ ላይ ጨምር" (Add to Cart) የሚለውን በመጫን ወደ ክፍያ መሄድ ይችላሉ። እንዲሁም በቴሌግራም መለያችን @On838 ወይም በስልክ በመደወል በቀጥታ ማዘዝ ይችላሉ።'
  },
  {
    qEn: 'What are your delivery times and rates?',
    qAm: 'የማድረሻ ጊዜ እና ዋጋው እንዴት ነው?',
    aEn: 'We offer FREE express delivery in Addis Ababa. For most orders, it takes between 1 to 2 hours. Delivery to cities outside of Addis Ababa takes 24 to 48 hours via fast postal or bus courier services with small charges.',
    aAm: 'በአዲስ አበባ ውስጥ በነፃ በፍጥነት እናደርሳለን። ለአብዛኞቹ ትዕዛዞች ከ1 እስከ 2 ሰዓት ይወስዳል። ከአዲስ አበባ ውጭ ባሉ ከተሞች በፖስታ ወይም በፍጥነት ማመላለሻዎች በ24-48 ሰዓታት ውስጥ በትንሽ ክፍያ እናደርሳለን።'
  },
  {
    qEn: 'What payment options do you support?',
    qAm: 'ምን ዓይነት የክፍያ አማራጮችን ትቀበላላችሁ?',
    aEn: 'We support Cash on Delivery, Telebirr Wallet Transfer, and Direct Bank Transfer via Commercial Bank of Ethiopia (CBE) and Awash Bank.',
    aAm: 'ሲረከቡ የሚከፈልበትን (Cash on Delivery) መንገድ፣ በቴሌብር (Telebirr) እና በኢትዮጵያ ንግድ ባንክ (CBE) ወይም አዋሽ ባንክ ቀጥታ የባንክ ማስተላለፊያን እንደግፋለን።'
  },
  {
    qEn: 'Are the products genuine and do they have warranties?',
    qAm: 'ምርቶቹ ትክክለኛ (Original) ናቸው? ዋስትናስ አላቸው?',
    aEn: 'Yes, all products sold at H-Market are 100% genuine and original. We provide detailed warranty certificates ranging from 1 to 2 years depending on the brand and item.',
    aAm: 'አዎ፣ በH-Market የሚሸጡ ሁሉም ምርቶች 100% ኦሪጅናል እና እውነተኛ ናቸው። እንደ ምርቱ ዓይነት እና ብራንድ ከ1 እስከ 2 ዓመት የሚደርስ ዝርዝር የዋስትና ሰርተፍኬት እንሰጣለን።'
  }
];
