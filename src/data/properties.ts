import type {
  AppNotification,
  BannerSlide,
  Lead,
  MembershipPlan,
  Property,
  Tour,
  UserProfile,
} from '../types';

export const IMAGES = {
  villaHero: '/src/assets/images/prop_modern_villa_hero_1798431574177.jpg',
  terracottaVilla: '/src/assets/images/prop_terracotta_villa_1798431575446.jpg',
  modernLiving: '/src/assets/images/prop_modern_living_1798431575335.jpg',
  penthouseTerrace: '/src/assets/images/prop_penthouse_terrace_1798431575345.jpg',
  villaDriveway: '/src/assets/images/prop_luxury_villa_driveway_1798431575682.jpg',
  agentRohan: '/src/assets/images/agent_rohan_1798431576009.jpg',
} as const;

export const STATE_SEEDS = [
  {
    state: 'Delhi NCR',
    city: 'New Delhi',
    areas: [
      'Vasant Vihar',
      'Hauz Khas',
      'Greater Kailash II',
      'Defence Colony',
      'Dwarka Sec 12',
      'Saket',
      'Chanakyapuri',
    ],
  },
  {
    state: 'Maharashtra',
    city: 'Mumbai & Pune',
    areas: [
      'Bandra West, Mumbai',
      'Powai, Mumbai',
      'Andheri West, Mumbai',
      'Worli Sea Face, Mumbai',
      'Koregaon Park, Pune',
      'Baner, Pune',
      'Kalyani Nagar, Pune',
    ],
  },
  {
    state: 'Haryana',
    city: 'Gurugram',
    areas: [
      'DLF Phase 4',
      'Golf Course Road',
      'Sohna Road',
      'Sector 42',
      'Nirvana Country',
      'Palam Vihar',
      'Sector 56',
    ],
  },
  {
    state: 'Karnataka',
    city: 'Bengaluru',
    areas: [
      'Indiranagar',
      'Koramangala',
      'Whitefield',
      'Jayanagar',
      'Sadashivanagar',
      'HSR Layout',
      'Hebbal',
    ],
  },
  {
    state: 'Telangana',
    city: 'Hyderabad',
    areas: [
      'Jubilee Hills',
      'Banjara Hills',
      'Gachibowli',
      'Kondapur',
      'Madhapur',
      'Kokapet',
      'Manikonda',
    ],
  },
  {
    state: 'Uttar Pradesh',
    city: 'Noida & Lucknow',
    areas: [
      'Sector 150, Noida',
      'Sector 62, Noida',
      'Gomti Nagar, Lucknow',
      'Hazratganj, Lucknow',
      'Indirapuram, Ghaziabad',
      'Vaishali, Ghaziabad',
      'Greater Noida West',
    ],
  },
  {
    state: 'Rajasthan',
    city: 'Jaipur & Udaipur',
    areas: [
      'Vaishali Nagar, Jaipur',
      'Malviya Nagar, Jaipur',
      'C-Scheme, Jaipur',
      'Mansarovar, Jaipur',
      'Fateh Sagar, Udaipur',
      'Jagatpura, Jaipur',
      'Bani Park, Jaipur',
    ],
  },
  {
    state: 'Gujarat',
    city: 'Ahmedabad & Surat',
    areas: [
      'Satellite, Ahmedabad',
      'SG Highway, Ahmedabad',
      'Bopal, Ahmedabad',
      'Prahlad Nagar, Ahmedabad',
      'Vesu, Surat',
      'Piplod, Surat',
      'Alkapuri, Vadodara',
    ],
  },
  {
    state: 'Tamil Nadu',
    city: 'Chennai',
    areas: [
      'Adyar',
      'Anna Nagar',
      'Besant Nagar',
      'Boat Club Road',
      'Velachery',
      'OMR Sholinganallur',
      'T. Nagar',
    ],
  },
  {
    state: 'West Bengal',
    city: 'Kolkata',
    areas: [
      'Salt Lake Sector V',
      'New Town',
      'Ballygunge',
      'Alipore',
      'Park Street',
      'Rajarhat',
      'Tollygunge',
    ],
  },
  {
    state: 'Goa',
    city: 'North & South Goa',
    areas: [
      'Porvorim',
      'Assagao',
      'Candolim',
      'Anjuna',
      'Dona Paula',
      'Panaji',
      'Colva',
    ],
  },
  {
    state: 'Kerala',
    city: 'Kochi & Trivandrum',
    areas: [
      'Kakkanad, Kochi',
      'Marine Drive, Kochi',
      'Edappally, Kochi',
      'Panampilly Nagar, Kochi',
      'Kowdiar, Trivandrum',
      'Kazhakootam, Trivandrum',
      'Vyttila, Kochi',
    ],
  },
  {
    state: 'Punjab',
    city: 'Mohali & Ludhiana',
    areas: [
      'Sector 70, Mohali',
      'Aerocity, Mohali',
      'Sarabha Nagar, Ludhiana',
      'Model Town, Ludhiana',
      'Ranjit Avenue, Amritsar',
      'Zirakpur',
      'Kharar',
    ],
  },
  {
    state: 'Madhya Pradesh',
    city: 'Indore & Bhopal',
    areas: [
      'Vijay Nagar, Indore',
      'Super Corridor, Indore',
      'AB Road, Indore',
      'Arera Colony, Bhopal',
      'Kolar Road, Bhopal',
      'Palasia, Indore',
      'Rau, Indore',
    ],
  },
  {
    state: 'Chandigarh',
    city: 'Chandigarh',
    areas: [
      'Sector 17',
      'Sector 9',
      'Sector 8',
      'Sector 22',
      'Sector 35',
      'Sector 44',
      'Manimajra',
    ],
  },
];

export const APNA_GHAR_STATES = STATE_SEEDS.map((s) => s.state);

export const SMART_LOCATIONS = STATE_SEEDS.flatMap((seed) =>
  seed.areas.map((raw) => {
    const parts = raw.split(',').map((x) => x.trim());
    return {
      area: parts[0],
      city: parts[1] || seed.city,
      state: seed.state,
    };
  })
);

const GALLERY_POOL = [
  IMAGES.villaDriveway,
  IMAGES.modernLiving,
  IMAGES.penthouseTerrace,
  IMAGES.terracottaVilla,
  IMAGES.villaHero,
];

export const FEATURED_PROPERTIES: Property[] = [
  {
    id: 'p1',
    title: 'Saffron Courtyard Villa',
    state: 'Delhi NCR',
    city: 'New Delhi',
    area: 'Vasant Vihar',
    loc: 'Vasant Vihar, New Delhi',
    price: '₹3.40 Cr',
    mode: 'buy',
    category: 'Villa',
    beds: '4 Bed',
    baths: '3 Baths',
    sqft: '2,450 sq.ft',
    parking: 'Dual Garage',
    age: '1 Year old',
    rating: 4.9,
    badge: 'Prime Buy',
    img: IMAGES.villaHero,
    gallery: [
      IMAGES.villaDriveway,
      IMAGES.modernLiving,
      IMAGES.penthouseTerrace,
      IMAGES.terracottaVilla,
    ],
    status: 'Approved',
    rera: true,
    reraId: 'DLRERA2025P0014',
    owner: 'Rohan Malhotra',
    views: 1240,
    distanceKm: 2.4,
    driveMin: 8,
    lat: 28.5603,
    lng: 77.1617,
    desc: 'Saffron Courtyard Villa offers modern luxury, Vastu-compliant sunlit layouts, and a private landscaped courtyard in the heart of Vasant Vihar. RERA verified title (DLRERA2025P0014), double-height glazing, Italian marble flooring, and dual EV garage.',
  },
  {
    id: 'p2',
    title: 'Palm Crest Residence',
    state: 'Haryana',
    city: 'Gurugram',
    area: 'Sector 42',
    loc: 'Sector 42, Gurugram',
    price: '₹1.60 Cr',
    mode: 'buy',
    category: 'Apartment',
    beds: '3 Bed',
    baths: '2 Baths',
    sqft: '2,150 sq.ft',
    parking: '2 Covered',
    age: '1 Year old',
    rating: 4.8,
    badge: 'Ready to Move',
    img: IMAGES.modernLiving,
    gallery: [
      IMAGES.modernLiving,
      IMAGES.villaHero,
      IMAGES.penthouseTerrace,
      IMAGES.terracottaVilla,
    ],
    status: 'Approved',
    rera: true,
    reraId: 'RC/REP/HARERA/GGM/614',
    owner: 'Rohan Malhotra',
    views: 842,
    distanceKm: 5.1,
    driveMin: 14,
    lat: 28.4595,
    lng: 77.0928,
    desc: 'Sunlit corner 3BHK residence featuring Italian white marble floors, custom walnut millwork, and unobstructed Aravalli green views minutes from Rapid Metro.',
  },
  {
    id: 'p3',
    title: 'Bandra Sea-View Suite',
    state: 'Maharashtra',
    city: 'Mumbai',
    area: 'Bandra West',
    loc: 'Bandra West, Mumbai',
    price: '₹95,000/mo',
    mode: 'rent',
    category: 'Penthouse',
    beds: '3 Bed',
    baths: '3 Baths',
    sqft: '2,400 sq.ft',
    parking: '2 Stilt Bays',
    age: 'New Launch',
    rating: 4.9,
    badge: 'Prime Rent',
    img: IMAGES.penthouseTerrace,
    gallery: [
      IMAGES.penthouseTerrace,
      IMAGES.modernLiving,
      IMAGES.villaDriveway,
      IMAGES.terracottaVilla,
    ],
    status: 'Approved',
    rera: true,
    reraId: 'P51800041209',
    owner: 'Ananya Sharma',
    views: 690,
    distanceKm: 3.2,
    driveMin: 11,
    lat: 19.0596,
    lng: 72.8295,
    desc: 'High-floor luxury terrace suite overlooking the Arabian Sea and Bandra skyline with private deck lounge, smart lighting, and 24x7 concierge access.',
  },
  {
    id: 'p4',
    title: 'DLF Crest Garden Villa',
    state: 'Haryana',
    city: 'Gurugram',
    area: 'DLF Phase 5',
    loc: 'DLF Phase 5, Gurugram',
    price: '₹4.25 Cr',
    mode: 'buy',
    category: 'Villa',
    beds: '5 Bed',
    baths: '5 Baths',
    sqft: '4,500 sq.ft',
    parking: '3 Covered',
    age: '2 Years old',
    rating: 4.9,
    badge: 'Exclusive',
    img: IMAGES.terracottaVilla,
    gallery: [
      IMAGES.terracottaVilla,
      IMAGES.villaDriveway,
      IMAGES.modernLiving,
      IMAGES.villaHero,
    ],
    status: 'Approved',
    rera: true,
    reraId: 'RC/REP/HARERA/GGM/709',
    owner: 'Rohan Malhotra',
    views: 1510,
    distanceKm: 6.8,
    driveMin: 18,
    lat: 28.4488,
    lng: 77.1011,
    desc: 'Expansive sandstone courtyard villa nestled in a gated enclave with heated plunge pool, double colonnaded verandas, and landscaped lawn.',
  },
  {
    id: 'veranda-loft',
    title: 'Veranda Sky Loft',
    state: 'Telangana',
    city: 'Hyderabad',
    area: 'Banjara Hills',
    loc: 'Banjara Hills, Hyderabad',
    price: '₹62,000/mo',
    mode: 'rent',
    category: 'Penthouse',
    beds: '3 Bed',
    baths: '3 Baths',
    sqft: '2,100 sq.ft',
    parking: '2 Covered',
    age: '1 Year old',
    rating: 4.8,
    badge: 'Prime Rent',
    img: IMAGES.penthouseTerrace,
    gallery: [
      IMAGES.penthouseTerrace,
      IMAGES.modernLiving,
      IMAGES.terracottaVilla,
      IMAGES.villaHero,
    ],
    status: 'Draft',
    rera: true,
    reraId: 'P02400005112',
    owner: 'Rohan Malhotra',
    views: 420,
    distanceKm: 4.0,
    driveMin: 12,
    lat: 17.4156,
    lng: 78.4347,
    desc: 'Architectural loft apartment with wrap-around sky deck, teak decking, recessed dusk lighting, and seamless indoor-outdoor entertaining.',
  },
];

function generateStateProperties(): Property[] {
  const categories = ['Villa', 'Apartment', 'House', 'Bungalow', 'Farmhouse'];
  const prefixes = [
    'Saffron',
    'Aravalli',
    'Veranda',
    'Emerald',
    'Lotus',
    'Royal',
    'Skyline',
    'Vastu',
    'Serene',
    'Palm',
  ];
  const suffixes = [
    'Courtyard Villa',
    '3BHK Residence',
    'Sky Penthouse',
    'Garden Bungalow',
    'Estate Farmhouse',
    'Heritage Home',
    'Terrace Suites',
  ];
  const images = [
    IMAGES.terracottaVilla,
    IMAGES.modernLiving,
    IMAGES.penthouseTerrace,
    IMAGES.villaHero,
  ];
  const buyPrices = [
    '₹92 L',
    '₹1.25 Cr',
    '₹1.60 Cr',
    '₹2.15 Cr',
    '₹2.80 Cr',
    '₹3.40 Cr',
    '₹4.75 Cr',
  ];
  const rentPrices = [
    '₹28,000/mo',
    '₹36,000/mo',
    '₹45,000/mo',
    '₹58,000/mo',
    '₹62,000/mo',
    '₹75,000/mo',
    '₹92,000/mo',
  ];
  const beds = ['2 Bed', '3 Bed', '3 Bed', '4 Bed', '5 Bed', '3 Bed', '4 Bed'];
  const sqfts = [
    '1,350 sq.ft',
    '1,820 sq.ft',
    '2,150 sq.ft',
    '2,600 sq.ft',
    '3,400 sq.ft',
    '1,980 sq.ft',
    '4,200 sq.ft',
  ];

  const list: Property[] = [];
  let counter = 101;

  STATE_SEEDS.forEach((seed, sIdx) => {
    seed.areas.forEach((areaRaw, aIdx) => {
      const isRent = aIdx % 3 === 2;
      const isNew = aIdx % 4 === 1;
      const cat = categories[(sIdx + aIdx) % categories.length];
      const prefix = prefixes[(sIdx * 3 + aIdx) % prefixes.length];
      const suffix = suffixes[(sIdx + aIdx * 2) % suffixes.length];
      const areaParts = areaRaw.split(',').map((x) => x.trim());
      const area = areaParts[0];
      const city = areaParts[1] || seed.city;
      const img = images[(sIdx + aIdx) % images.length];

      list.push({
        id: String(counter++),
        title: `${prefix} ${suffix}`,
        state: seed.state,
        city,
        area,
        loc: `${area}, ${city}, ${seed.state}`,
        price: isRent
          ? rentPrices[(sIdx + aIdx) % rentPrices.length]
          : buyPrices[(sIdx + aIdx) % buyPrices.length],
        mode: isRent ? 'rent' : isNew ? 'new' : 'buy',
        category: cat,
        beds: beds[aIdx % beds.length],
        baths: `${2 + (aIdx % 3)} Baths`,
        sqft: sqfts[aIdx % sqfts.length],
        parking: aIdx % 2 === 0 ? '2 Covered' : 'Dual Garage',
        age: isNew ? 'New Launch' : `${1 + (aIdx % 3)} Years old`,
        rating: Number((4.6 + ((sIdx + aIdx) % 4) * 0.1).toFixed(1)),
        img,
        gallery: [img, ...GALLERY_POOL.filter((g) => g !== img).slice(0, 3)],
        status: (sIdx + aIdx) % 15 === 0 ? 'Pending' : 'Approved',
        rera: true,
        reraId: `RERA${seed.state.slice(0, 2).toUpperCase()}2025P0${counter}`,
        owner: aIdx % 2 === 0 ? 'Rohan Malhotra' : 'Ananya Sharma',
        views: 120 + ((sIdx * 37 + aIdx * 19) % 900),
        distanceKm: Number((1.4 + ((sIdx + aIdx) % 9) * 0.7).toFixed(1)),
        driveMin: 6 + ((sIdx + aIdx) % 14),
        desc: `${prefix} ${suffix} in ${area}, ${city} offers Vastu-compliant sunlit spaces, verified clear title, premium finishes, and convenient connectivity to transit and green parks.`,
      });
    });
  });

  return list;
}

export const INITIAL_PROPERTIES: Property[] = [
  ...FEATURED_PROPERTIES,
  ...generateStateProperties(),
];

export const MAP_PIN_ITEMS: Property[] = [
  FEATURED_PROPERTIES[0], // ₹3.40 Cr
  {
    ...FEATURED_PROPERTIES[1],
    id: 'map-pin-2',
    title: 'Aravalli Crest 3BHK',
    price: '₹2.15 Cr',
    badge: 'Ready to Move',
    loc: 'Sector 42, GGN · 3 Bed · 1,980 sq.ft',
  },
  FEATURED_PROPERTIES[4], // Veranda Sky Loft ₹62,000/mo
];

export const HOME_CATEGORIES = [
  { id: 'All', name: 'All' },
  { id: 'Houses', name: 'Houses' },
  { id: 'Apartments', name: 'Apartments' },
  { id: 'Villas', name: 'Villas' },
  { id: 'Land', name: 'Land' },
  { id: 'Commercial', name: 'Commercial' },
];

export const DEFAULT_BANNERS: BannerSlide[] = [
  {
    id: 'b1',
    title: 'Year-End Independent Villa Collection',
    subtitle: 'Handpicked courtyard villas in Jaipur, Pune & Bengaluru',
    cta: 'View Homes',
    img: IMAGES.villaHero,
    targetRoute: 'explore',
  },
  {
    id: 'b2',
    title: 'Verified Zero-Brokerage Homes',
    subtitle: 'Direct owner deals across Delhi NCR & Mumbai',
    cta: 'Explore Now',
    img: IMAGES.terracottaVilla,
    targetRoute: 'explore',
  },
  {
    id: 'b3',
    title: 'Weekend Farmhouses & Retreats',
    subtitle: 'Private lawns & pools ready to tour this week',
    cta: 'Book Tour',
    img: IMAGES.penthouseTerrace,
    targetRoute: 'detail',
  },
  {
    id: 'b4',
    title: 'Sell or Rent Your Property Fast',
    subtitle: 'Post your verified listing in 60 seconds',
    cta: 'Post Free',
    img: IMAGES.modernLiving,
    targetRoute: 'agent',
  },
];

export const DEFAULT_PROFILE: UserProfile = {
  name: 'Rohan Malhotra',
  mobile: '+91 98765 43210',
  email: 'rohan.malhotra@apnaghar.in',
  address: 'Flat 402, Sea Breeze Apts, Carter Road',
  location: 'Delhi NCR, India',
  city: 'Delhi NCR, India',
  avatar: IMAGES.agentRohan,
  role: 'RERA Pro Agent',
};

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'pro',
    name: 'Apna Ghar Pro',
    badge: 'Most Popular',
    validity: '30 Days',
    price: '₹999/mo',
    gradient: 'from-indigo-700 to-violet-800',
    description:
      'Built for active sellers & agents listing multiple homes with priority buyer inquiries and verified seller trust.',
    features: [
      '10 Active Listings',
      'Verified Seller Badge',
      'Priority Search Placement',
      'Direct WhatsApp & Call Leads',
    ],
  },
  {
    id: 'diamond',
    name: 'VIP Diamond Boost',
    badge: 'Top Visibility',
    validity: '90 Days',
    price: '₹2,499/qtr',
    gradient: 'from-zinc-900 to-neutral-700',
    description:
      'Maximum exposure across homepage hero banners, state spotlights, and featured map pins.',
    features: [
      'Unlimited Active Listings',
      'Homepage Banner Rotation',
      'Dedicated Relationship Manager',
      'Instant Verified Tour Alerts',
    ],
  },
  {
    id: 'starter',
    name: 'Emerald Starter',
    badge: 'Free Trial',
    validity: '14 Days',
    price: '₹0/14 days',
    gradient: 'from-emerald-700 to-teal-800',
    description:
      'Ideal for individual homeowners looking to rent or sell a single verified property with zero brokerage.',
    features: [
      '2 Active Listings',
      'Direct Buyer Inquiries',
      'In-App Tour Scheduling',
      'Basic Listing Analytics',
    ],
  },
];

export const DEFAULT_LEADS: Lead[] = [
  {
    id: 'l1',
    buyerName: 'Ananya Deshmukh',
    budget: '₹3.5 Cr',
    propertyTitle: 'Saffron Courtyard Villa',
    note: 'Pre-approved home loan · prefers morning call',
    phone: '+91 98112 44019',
    timeAgo: '18 min ago',
  },
  {
    id: 'l2',
    buyerName: 'Siddharth Verma',
    budget: '₹1.7 Cr',
    propertyTitle: 'Palm Crest Residence',
    note: 'Looking to close within 45 days',
    phone: '+91 99100 88214',
    timeAgo: '2 hrs ago',
  },
];

export const DEFAULT_TOURS: Tour[] = [
  {
    id: 't1',
    slotLabel: 'TODAY · 4:30 PM',
    visitorNames: 'Meera & Kabir Kapoor',
    propertyTitle: 'Saffron Courtyard Villa',
    date: '2026-12-27',
    phone: '+91 98201 55102',
    confirmed: false,
  },
  {
    id: 't2',
    slotLabel: 'TOMORROW · 11:00 AM',
    visitorNames: 'Arjun Nair',
    propertyTitle: 'Palm Crest Residence',
    date: '2026-12-28',
    phone: '+91 98450 22319',
    confirmed: true,
  },
];

export const DEFAULT_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n1',
    title: 'Tour Confirmed for Saffron Villa',
    body: 'Meera & Kabir Kapoor requested a 4:30 PM walkthrough today.',
    time: '12m ago',
    read: false,
    targetRoute: 'agent',
  },
  {
    id: 'n2',
    title: 'New RERA Verified Listing in Bandra',
    body: 'Bandra Sea-View Suite is now open for private viewings.',
    time: '2h ago',
    read: false,
    targetRoute: 'detail',
    propertyId: 'p3',
  },
];

export const HELP_FAQS = [
  {
    q: 'How are properties verified on Apna Ghar?',
    a: 'Every project listing includes a RERA registration number checked against state authority records before going live.',
  },
  {
    q: 'Do buyers pay any brokerage fee?',
    a: 'Zero brokerage on direct-owner and verified developer listings marked in the app.',
  },
  {
    q: 'How do I reschedule a scheduled tour?',
    a: 'Open the Agent Studio or message the advisor directly via WhatsApp or Call from the property page.',
  },
];
