import {
  PenNib,
  Palette,
  Feather,
  ArrowsClockwise,
  Drop,
  PersonArmsSpread,
  Shield,
  Footprints,
  User,
} from '@phosphor-icons/react'

const IGNORED_ASSETS = new Set(['hero.png', 'react.svg', 'vite.svg'])

const files = import.meta.glob('./assets/*.{png,jpg,jpeg,jpe,webp,avif,gif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const lib: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) {
  const file = path.split('/').pop()!.toLowerCase()
  if (IGNORED_ASSETS.has(file)) continue
  lib[file] = url
  lib[file.replace(/\.[^.]+$/, '')] = url
}

export const asset = (name?: string): string | undefined => {
  if (!name) return undefined
  const k = name.trim().toLowerCase()
  return lib[k] ?? lib[k.replace(/\.[^.]+$/, '')]
}

export const ICONS = {
  arms: PersonArmsSpread,
  chest: Shield,
  legs: Footprints,
  back: User,
  drop: Drop,
  pen: PenNib,
  palette: Palette,
  feather: Feather,
  rework: ArrowsClockwise,
}
export type IconKey = keyof typeof ICONS

export interface Hours {
  days: string
  time: string
}

export interface Location {
  title: string
  address: string
  detail: string
  mapQuery: string
  hours: Hours[]
}

export const SHOP = {
  name: 'Sangue Blu Tattoo Shop',
  tagline: 'Un ricordo, una scelta, un segno. Il tuo segno.',
  logo: '/logo.png',
  currency: '€',
  locations: [
    {
      title: 'Sangue Blu Studio, Rome',
      address: 'WG67+44 Rome, Metropolitan City of Rome Capital, Italy',
      detail: 'Walk-ins are welcome for consultations during opening hours.',
      mapQuery: 'WG67+44 Rome, Metropolitan City of Rome Capital, Italy',
      hours: [
        { days: 'Monday – Friday', time: '9:30 AM – 7:00 PM' },
        { days: 'Saturday', time: '10:00 AM – 7:00 PM' },
        { days: 'Sunday', time: 'Closed' },
      ],
    },
  ] as Location[],
  notes: [
    'A deposit secures your session date and is deducted from the final price.',
    'Clients must be 18 or older and bring a valid ID.',
    'Cancel or move a session at least 48 hours ahead to keep your deposit.',
    'Final prices depend on size, detail and placement, and we confirm them before we start.',
  ],
}

export interface Channel {
  id: string
  name: string
  handle: string
  href: string
  bestFor: string
  reply: string
  action: string
}

export const CHANNELS: Channel[] = [
  {
    id: 'dm',
    name: 'Instagram DM & WhatsApp',
    handle: '+39 327 199 4456',
    href: 'https://wa.me/393271994456',
    bestFor: 'Booking, quotes and sending reference images',
    reply: 'Within a few hours during opening hours',
    action: 'Inquire on WhatsApp / DM',
  },
  {
    id: 'call',
    name: 'Phone call',
    handle: '+39 327 199 4456',
    href: 'tel:+393271994456',
    bestFor: 'Quick questions and urgent schedule changes',
    reply: 'Immediate during opening hours',
    action: 'Call the Studio',
  },
]

export const orderHref = (code?: string, name?: string) => {
  const text = encodeURIComponent(
    code
      ? `Ciao! I'd like to book ${name ?? 'a session'} (Ref. ${code}).`
      : "Ciao! I'd like to book a custom tattoo.",
  )
  return code
    ? `${CHANNELS[0].href}?ref=${encodeURIComponent(code)}&text=${text}`
    : `${CHANNELS[0].href}?text=${text}`
}

export interface Category {
  id: string
  name: string
  blurb: string
  icon: IconKey
  dot: string
  bg: string
  heart: string
}

export const CATEGORIES: Category[] = [
  {
    id: 'arms',
    name: 'Arms & Forearms',
    blurb: 'Single-needle accents, forearm pieces, and flowing half-sleeves.',
    icon: 'arms',
    dot: '#477BAA',
    bg: '#E3ECF5',
    heart: '#2F5C88',
  },
  {
    id: 'chest',
    name: 'Chest & Sternum',
    blurb: 'Symmetrical eagle compositions, bold statement pieces, and torso layouts.',
    icon: 'chest',
    dot: '#B99A62',
    bg: '#F4ECDD',
    heart: '#8E7342',
  },
  {
    id: 'legs',
    name: 'Legs & Calves',
    blurb: 'Neo-traditional flash, calf panels, and structured leg compositions.',
    icon: 'legs',
    dot: '#6C8FB5',
    bg: '#E8EFF6',
    heart: '#41668F',
  },
  {
    id: 'back',
    name: 'Back & Neck',
    blurb: 'Upper-back focal pieces, spine placements, and full-back projects.',
    icon: 'back',
    dot: '#172B46',
    bg: '#DDE3EB',
    heart: '#172B46',
  },
  {
    id: 'aftercare',
    name: 'Aftercare',
    blurb: 'Everything needed to heal fresh ink cleanly.',
    icon: 'drop',
    dot: '#8AA9C7',
    bg: '#EAF1F7',
    heart: '#4E7399',
  },
]

export interface Product {
  id: string
  code: string
  name: string
  category: string
  price: number
  from?: boolean
  size: string
  specs: string
  description: string
  badge?: string
  featured?: boolean
  image?: string
}

export const PRODUCTS: Product[] = [
  // 1. ARMS & FOREARMS
  {
    id: 'arm-fine-detail',
    code: 'AR-01',
    name: 'Inner Arm Illustrative Piece',
    category: 'arms',
    price: 130,
    from: true,
    size: '8 – 12 cm',
    specs: 'Blackwork & fine shading',
    description: 'Custom illustrative artwork proportioned for the bicep, tricep, or inner forearm.',
    badge: 'Studio Work',
    featured: true,
    image: 'arm1.jpg',
  },
  {
    id: 'arm-script',
    code: 'AR-02',
    name: 'Forearm Fine Line & Script',
    category: 'arms',
    price: 80,
    from: true,
    size: 'Up to 8 cm',
    specs: 'Single needle, crisp black ink',
    description: 'Delicate lettering, dates, or minimal symbols placed cleanly along the forearm.',
  },
  {
    id: 'arm-half-sleeve',
    code: 'AR-03',
    name: 'Custom Half Sleeve',
    category: 'arms',
    price: 700,
    from: true,
    size: 'Shoulder to elbow',
    specs: 'Multi-session, drawn to anatomy',
    description: 'A cohesive multi-element composition wrapped naturally around your arm.',
  },

  // 2. CHEST & STERNUM
  {
    id: 'chest-spread-wings',
    code: 'CH-01',
    name: 'Full Chest Eagle & Wings',
    category: 'chest',
    price: 650,
    from: true,
    size: 'Full upper chest',
    specs: 'Black & grey realism / bold line',
    description: 'Wide symmetrical chest piece engineered to follow collarbone and pectoral structure.',
    badge: 'Signature',
    featured: true,
    image: 'chest1.jpg',
  },
  {
    id: 'chest-ornamental',
    code: 'CH-02',
    name: 'Panoramic Chest Composition',
    category: 'chest',
    price: 750,
    from: true,
    size: 'Full chest span',
    specs: 'Multi-session, custom mapped',
    description: 'Detailed bilateral chest work combining dark shading, filigree, and bold focal points.',
    image: 'chest 2.jpg',
  },

  // 3. LEGS & CALVES
  {
    id: 'leg-calf-panel',
    code: 'LG-01',
    name: 'Calf & Shin Statement Piece',
    category: 'legs',
    price: 240,
    from: true,
    size: '14 – 18 cm',
    specs: 'Blackwork with rich contrast',
    description: 'Vertical composition shaped specifically for the calf muscle or lower leg.',
    badge: 'Featured',
    featured: true,
    image: 'leg1.jpg',
  },
  {
    id: 'leg-neo-trad',
    code: 'LG-02',
    name: 'Upper Leg / Thigh Custom',
    category: 'legs',
    price: 320,
    from: true,
    size: '18 – 24 cm',
    specs: 'Bold line & smooth whip-shading',
    description: 'Large-format leg artwork taking advantage of the thigh’s natural canvas.',
    image: 'leg2.jpg',
  },
  {
    id: 'leg-flash-medium',
    code: 'LG-03',
    name: 'Lower Leg Flash Placement',
    category: 'legs',
    price: 160,
    size: '10 – 14 cm',
    specs: 'Ready-to-ink or adapted flash',
    description: 'Clean standalone piece ideal for above the ankle or outer calf.',
    image: 'leg3.jpg',
  },

  // 4. BACK & NECK
  {
    id: 'back-upper-nape',
    code: 'BK-01',
    name: 'Upper Back & Nape Focal Piece',
    category: 'back',
    price: 220,
    from: true,
    size: '10 – 15 cm',
    specs: 'Black & red ink accent',
    description: 'High-impact placement centered between the shoulder blades or below the neckline.',
    badge: 'Rome',
    image: 'back1.jpg',
  },
  {
    id: 'back-full-canvas',
    code: 'BK-02',
    name: 'Full Back Project',
    category: 'back',
    price: 1200,
    from: true,
    size: 'Full back',
    specs: 'Multi-session, consultation first',
    description: 'Our largest anatomical canvas, custom-drawn and mapped over multiple sessions.',
    badge: 'Consultation',
  },

  // 5. AFTERCARE
  {
    id: 'balm',
    code: 'AC-01',
    name: 'Healing Balm',
    category: 'aftercare',
    price: 12,
    size: '50 ml',
    specs: 'Fragrance-free, vegan',
    description: 'Lightweight soothing balm formulated for the first two weeks of healing.',
  },
  {
    id: 'wash',
    code: 'AC-02',
    name: 'Gentle Tattoo Wash',
    category: 'aftercare',
    price: 10,
    size: '100 ml',
    specs: 'pH-balanced, unscented',
    description: 'Cleans fresh ink gently without drying or irritating healing skin.',
  },
]

export const resolveProductImage = (product: Product): string | undefined =>
  asset(product.image)

export const price = (p: Product) => `${p.from ? 'From ' : ''}${SHOP.currency}${p.price}`

export const mapsUrl = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`