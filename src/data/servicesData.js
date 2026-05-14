export const categories = [
  { id: 'pedicure', label: 'Pedicure', emoji: '🦶' },
  { id: 'manicure', label: 'Manicure', emoji: '💅' },
  { id: 'nail-enhancement', label: 'Nail Enhancement', emoji: '💎' },
  { id: 'kids', label: 'Kids (12 & Under)', emoji: '👧' },
  { id: 'a-la-carte', label: 'À La Carte', emoji: '✂️' },
  { id: 'waxing', label: 'Waxing', emoji: '🌸' },
  { id: 'deluxe', label: 'Deluxe Premium', emoji: '👁️' },
  { id: 'additional', label: 'Additional', emoji: '➕' },
];

export const services = [
  // ─── PEDICURE ────────────────────────────────────────────
  { id: 1,  cat: 'pedicure', name: 'Basic Pedicure',           variant: 'Regular',     time: '40 min',      price: '$38',  badge: null },
  { id: 2,  cat: 'pedicure', name: 'Basic Pedicure',           variant: 'Gel',         time: '50 min',      price: '$50',  badge: 'Popular' },
  { id: 3,  cat: 'pedicure', name: 'Honey Spa Pedicure',       variant: 'Regular',     time: '50 min',      price: '$52',  badge: null },
  { id: 4,  cat: 'pedicure', name: 'Honey Spa Pedicure',       variant: 'Gel',         time: '50 min',      price: '$62',  badge: null },
  { id: 5,  cat: 'pedicure', name: 'Deluxe Pedicure',          variant: 'Regular',     time: '50 min',      price: '$55',  badge: null },
  { id: 6,  cat: 'pedicure', name: 'Deluxe Pedicure',          variant: 'Gel',         time: '1 hr',        price: '$65',  badge: null },
  { id: 7,  cat: 'pedicure', name: 'Oxygen Pedicure',          variant: 'Regular',     time: '50 min',      price: '$69',  badge: 'Luxury' },
  { id: 8,  cat: 'pedicure', name: 'Oxygen Pedicure',          variant: 'Gel',         time: '1 hr',        price: '$79',  badge: 'Luxury' },
  { id: 9,  cat: 'pedicure', name: 'Collagen Pedicure',        variant: 'Regular',     time: '50 min',      price: '$69',  badge: 'Luxury' },
  { id: 10, cat: 'pedicure', name: 'Collagen Pedicure',        variant: 'Gel',         time: '1 hr',        price: '$79',  badge: 'Luxury' },
  { id: 11, cat: 'pedicure', name: 'Volcano Pedicure',         variant: 'Regular',     time: '50 min',      price: '$69',  badge: 'Luxury' },
  { id: 12, cat: 'pedicure', name: 'Volcano Pedicure',         variant: 'Gel',         time: '1 hr',        price: '$79',  badge: 'Luxury' },
  { id: 13, cat: 'pedicure', name: 'Luxury Detox Pedicure',    variant: 'Regular',     time: '50 min',      price: '$69',  badge: 'Luxury' },
  { id: 14, cat: 'pedicure', name: 'Luxury Detox Pedicure',    variant: 'Gel',         time: '1 hr',        price: '$79',  badge: 'Luxury' },
  { id: 15, cat: 'pedicure', name: 'Premier Pedicure',         variant: 'Regular',     time: '50 min',      price: '$73',  badge: 'Premium' },
  { id: 16, cat: 'pedicure', name: 'Premier Pedicure',         variant: 'Gel',         time: '1 hr',        price: '$83',  badge: 'Premium' },
  { id: 17, cat: 'pedicure', name: 'Luxury Tropical Pedicure', variant: 'Regular',     time: '50 min',      price: '$79',  badge: 'Premium' },
  { id: 18, cat: 'pedicure', name: 'Luxury Tropical Pedicure', variant: 'Gel',         time: '1 hr',        price: '$89',  badge: 'Premium' },
  { id: 19, cat: 'pedicure', name: 'VIP Honey Milk Pedicure',  variant: 'Regular',     time: '1 hr',        price: '$85',  badge: 'VIP' },
  { id: 20, cat: 'pedicure', name: 'VIP Honey Milk Pedicure',  variant: 'Gel',         time: '1 hr 15 min', price: '$95',  badge: 'VIP' },

  // ─── MANICURE ────────────────────────────────────────────
  { id: 21, cat: 'manicure', name: 'Basic Manicure',   variant: 'Regular', time: '25 min', price: '$22', badge: null },
  { id: 22, cat: 'manicure', name: 'Basic Manicure',   variant: 'Gel',     time: '30 min', price: '$39', badge: 'Popular' },
  { id: 23, cat: 'manicure', name: 'Deluxe Manicure',  variant: 'Regular', time: '40 min', price: '$30', badge: null },
  { id: 24, cat: 'manicure', name: 'Deluxe Manicure',  variant: 'Gel',     time: '50 min', price: '$45', badge: null },
  { id: 25, cat: 'manicure', name: 'Gel X',            variant: '',        time: '40 min', price: '$55', badge: 'Trending' },

  // ─── NAIL ENHANCEMENT ───────────────────────────────────
  { id: 26, cat: 'nail-enhancement', name: 'Acrylic (Reg Polish)',   variant: 'Fullset', time: '', price: '$55', badge: null },
  { id: 27, cat: 'nail-enhancement', name: 'Acrylic (Reg Polish)',   variant: 'Fill',    time: '', price: '$45', badge: null },
  { id: 28, cat: 'nail-enhancement', name: 'Acrylic (Gel Polish)',   variant: 'Fullset', time: '', price: '$55', badge: null },
  { id: 29, cat: 'nail-enhancement', name: 'Acrylic (Gel Polish)',   variant: 'Fill',    time: '', price: '$45', badge: null },
  { id: 30, cat: 'nail-enhancement', name: 'Acrylic (Liquid Gel)',   variant: 'Fullset', time: '', price: '$65', badge: 'Popular' },
  { id: 31, cat: 'nail-enhancement', name: 'Acrylic (Liquid Gel)',   variant: 'Fill',    time: '', price: '$50', badge: null },
  { id: 32, cat: 'nail-enhancement', name: 'Acrylic (S_Gel)',        variant: 'Fullset', time: '', price: '$65', badge: null },
  { id: 33, cat: 'nail-enhancement', name: 'Acrylic (S_Gel)',        variant: 'Fill',    time: '', price: '$50', badge: null },
  { id: 34, cat: 'nail-enhancement', name: 'Pink & White',           variant: 'Fullset', time: '', price: '$65', badge: null },
  { id: 35, cat: 'nail-enhancement', name: 'Pink & White',           variant: 'Fill',    time: '', price: '$50', badge: null },
  { id: 36, cat: 'nail-enhancement', name: 'Dipping Powder',         variant: 'Fullset', time: '', price: '$47', badge: 'Popular' },
  { id: 37, cat: 'nail-enhancement', name: 'Dipping Powder',         variant: 'Fill',    time: '', price: '$47', badge: null },

  // ─── KIDS (12 & UNDER) ──────────────────────────────────
  { id: 38, cat: 'kids', name: 'Polish Change',          variant: 'Hand',              time: '', price: '$10', badge: null },
  { id: 39, cat: 'kids', name: 'Polish Change',          variant: 'Feet',              time: '', price: '$15', badge: null },
  { id: 40, cat: 'kids', name: 'Basic Manicure/Pedicure', variant: 'Hand',             time: '', price: '$15', badge: null },
  { id: 41, cat: 'kids', name: 'Basic Manicure/Pedicure', variant: 'Feet',             time: '', price: '$25', badge: null },

  // ─── À LA CARTE ─────────────────────────────────────────
  { id: 42, cat: 'a-la-carte', name: 'French (Additional)', variant: 'Hand',            time: '', price: '$10', badge: null },
  { id: 43, cat: 'a-la-carte', name: 'French (Additional)', variant: 'Feet',            time: '', price: '$10', badge: null },
  { id: 44, cat: 'a-la-carte', name: 'French Dip',          variant: 'Hand',            time: '', price: '$15', badge: null },
  { id: 45, cat: 'a-la-carte', name: 'Polish Change',       variant: 'Hand',            time: '', price: '$15', badge: null },
  { id: 46, cat: 'a-la-carte', name: 'Polish Change',       variant: 'Feet',            time: '', price: '$25', badge: null },
  { id: 47, cat: 'a-la-carte', name: 'Gel Polish Change',   variant: 'Hand',            time: '', price: '$30', badge: null },
  { id: 48, cat: 'a-la-carte', name: 'Gel Polish Change',   variant: 'Feet',            time: '', price: '$30', badge: null },
  { id: 49, cat: 'a-la-carte', name: 'Gel Take Off',        variant: 'Hand',            time: '', price: '$10', badge: null },
  { id: 50, cat: 'a-la-carte', name: 'Gel Take Off',        variant: 'Feet',            time: '', price: '$10', badge: null },
  { id: 51, cat: 'a-la-carte', name: 'Acrylic Take Off',    variant: 'Hand',            time: '', price: '$15', badge: null },
  { id: 52, cat: 'a-la-carte', name: 'Broken Nail',         variant: 'Hand',            time: '', price: '$5',  badge: null },
  { id: 53, cat: 'a-la-carte', name: 'Broken Nail',         variant: 'Feet',            time: '', price: '$5',  badge: null },

  // ─── WAXING ─────────────────────────────────────────────
  { id: 54, cat: 'waxing', name: 'Upper Lip',          variant: '', time: '', price: '$8',  badge: null },
  { id: 55, cat: 'waxing', name: 'Eyebrow',            variant: '', time: '', price: '$15', badge: 'Popular' },
  { id: 56, cat: 'waxing', name: 'Chin',               variant: '', time: '', price: '$15', badge: null },
  { id: 57, cat: 'waxing', name: 'Underarm',           variant: '', time: '', price: '$20', badge: null },
  { id: 58, cat: 'waxing', name: 'Forehead',           variant: '', time: '', price: '$20', badge: null },
  { id: 59, cat: 'waxing', name: 'Full Arms',          variant: '', time: '', price: '$40', badge: null },
  { id: 60, cat: 'waxing', name: 'Back',               variant: '', time: '', price: '$40', badge: null },
  { id: 61, cat: 'waxing', name: 'Chest',              variant: '', time: '', price: '$35', badge: null },
  { id: 62, cat: 'waxing', name: 'Bikini',             variant: '', time: '', price: '$30', badge: null },
  { id: 63, cat: 'waxing', name: 'Brazilian',          variant: '', time: '', price: '$40', badge: 'Popular' },
  { id: 64, cat: 'waxing', name: 'Upper or Lower Legs', variant: '', time: '', price: '$35', badge: null },
  { id: 65, cat: 'waxing', name: 'Full Legs',          variant: '', time: '', price: '$55', badge: null },
  { id: 66, cat: 'waxing', name: 'Full Face',          variant: '', time: '', price: '$45', badge: null },

  // ─── DELUXE PREMIUM ─────────────────────────────────────
  { id: 67, cat: 'deluxe', name: 'Eyelash Extension',      variant: 'Full Set',  time: '', price: '$120–$150', badge: 'Luxury' },
  { id: 68, cat: 'deluxe', name: 'Extension Refill',       variant: '',          time: '', price: '$40–$100',  badge: null },
  { id: 69, cat: 'deluxe', name: 'Cluster Eyelash',        variant: '',          time: '', price: '$60',       badge: null },
  { id: 70, cat: 'deluxe', name: 'Cluster Eyelash Refill', variant: '',          time: '', price: '$60',       badge: null },
  { id: 71, cat: 'deluxe', name: 'Tinting Eyebrows',       variant: '',          time: '', price: '$20',       badge: null },

  // ─── ADDITIONAL ─────────────────────────────────────────
  { id: 72, cat: 'additional', name: 'Callus Removal',       variant: '', time: '', price: '$5',  badge: null },
  { id: 73, cat: 'additional', name: 'Extra Massage',        variant: '10 min',   time: '', price: '$15', badge: null },
  { id: 74, cat: 'additional', name: 'Collagen for Feet',    variant: '',         time: '', price: '$15', badge: null },
  { id: 75, cat: 'additional', name: 'Paraffin for Heels',   variant: '',         time: '', price: '$5',  badge: null },
];

