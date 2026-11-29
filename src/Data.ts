import { PenNib, Palette, Feather, ArrowsClockwise, Drop } from '@phosphor-icons/react'

const files = import.meta.glob('./assets/*.{png,jpg,jpeg,webp,avif,gif,svg}', {
  eager: true, query: '?url', import: 'default',
}) as Record<string, string>

const lib: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) {
  const file = path.split('/').pop()!.toLowerCase()
  lib[file] = url
  lib[file.replace(/\.[^.]+$/, '')] = url
}
export const asset = (name?: string): string | undefined => {
  if (!name) return undefined
  const k = name.toLowerCase()
  return lib[k] ?? lib[k.replace(/\.[^.]+$/, '')]
}
const samples = Object.entries(lib).filter(([k]) => k.includes('.') && !k.startsWith('logo')).map(([, u]) => u)

export const ICONS = { pen: PenNib, palette: Palette, feather: Feather, rework: ArrowsClockwise, drop: Drop }
export type IconKey = keyof typeof ICONS

export interface Hours { days: string; time: string }
export interface Location { title: string; address: string; detail: string; mapQuery: string; hours: Hours[] }
export const SHOP = {
  name: 'Sangue Blu Tattoo Shop',
  tagline: 'LA TUA STORIA, IL TUO STILE, Il tuo segno.',
  logo: asset('logo'),
  currency: '€',
  locations: [{
    title: 'Sangue Blu Studio, Rome',
    address: 'WG67+44 Rome, Metropolitan City of Rome Capital, Italy',
    detail: 'Walk-ins are welcome for consultations during opening hours.',
    mapQuery: 'WG67+44 Rome, Metropolitan City of Rome Capital, Italy',
    hours: [
      { days: 'Monday – Friday', time: '9:30 AM – 7:00 PM' },
      { days: 'Saturday', time: '10:00 AM – 7:00 PM' },
      { days: 'Sunday', time: 'Closed' },
    ],
  }] as Location[],
  notes: [
    'A deposit secures your session date and is deducted from the final price.',
    'Clients must be 18 or older and bring a valid ID.',
    'Cancel or move a session at least 48 hours ahead to keep your deposit.',
    'Final prices depend on size, detail and placement, and we confirm them before we start.',
  ],
}

export interface Channel { id: string; name: string; handle: string; href: string; bestFor: string; reply: string; action: string }
export const CHANNELS: Channel[] = [
  { id: 'dm', name: 'Instagram DM & phone', handle: '+39 327 199 4456', href: 'https://wa.me/393271994456',
    bestFor: 'Booking, quotes and sending reference images', reply: 'Within a few hours in opening hours', action: 'Message us' },
  { id: 'call', name: 'Phone call', handle: '+39 327 199 4456', href: 'tel:+393271994456',
    bestFor: 'Quick questions and urgent changes', reply: 'Immediate in opening hours', action: 'Call the studio' },
]
export const orderHref = (code?: string, name?: string) =>
  `${CHANNELS[0].href}?text=${encodeURIComponent(code ? `Ciao! I'd like to book ${code} – ${name}.` : "Ciao! I'd like to book a custom tattoo.")}`

export interface Category { id: string; name: string; blurb: string; icon: IconKey; dot: string; bg: string; heart: string }
export const CATEGORIES: Category[] = [
  { id: 'flash', name: 'Flash designs', blurb: 'Ready-to-ink artwork, one-off and first come first served.', icon: 'pen', dot: '#477BAA', bg: '#E3ECF5', heart: '#2F5C88' },
  { id: 'custom', name: 'Custom tattoos', blurb: 'Drawn from your story, sized and placed for you.', icon: 'palette', dot: '#B99A62', bg: '#F4ECDD', heart: '#8E7342' },
  { id: 'fine-line', name: 'Fine line & micro', blurb: 'Delicate single-needle work, small and precise.', icon: 'feather', dot: '#6C8FB5', bg: '#E8EFF6', heart: '#41668F' },
  { id: 'cover-up', name: 'Cover-ups & rework', blurb: 'Give an old tattoo a new life.', icon: 'rework', dot: '#172B46', bg: '#DDE3EB', heart: '#172B46' },
  { id: 'aftercare', name: 'Aftercare', blurb: 'Everything to heal your tattoo well.', icon: 'drop', dot: '#8AA9C7', bg: '#EAF1F7', heart: '#4E7399' },
]

export interface Product {
  id: string; code: string; name: string; category: string; price: number; from?: boolean
  size: string; specs: string; description: string; badge?: string; image?: string
}
export const PRODUCTS: Product[] = [
  { id: 'blue-rose', code: 'FL-01', name: 'Blue Rose', category: 'flash', price: 120, size: '8 cm', specs: 'Blackwork with blue wash', description: 'A classic rose in deep blue shading, ready to ink.', badge: 'Signature' },
  { id: 'roman-dagger', code: 'FL-02', name: 'Roman Dagger', category: 'flash', price: 140, size: '10 cm', specs: 'Black and grey, bold line', description: 'A gladius-inspired dagger wrapped in laurel.' },
  { id: 'she-wolf', code: 'FL-03', name: 'Capitoline She-Wolf', category: 'flash', price: 180, size: '12 cm', specs: 'Neo-traditional, two colours', description: 'Rome\u2019s she-wolf in a modern, graphic style.', badge: 'Rome' },
  { id: 'story-piece', code: 'CU-01', name: 'Custom small piece', category: 'custom', price: 150, from: true, size: 'Up to 10 cm', specs: 'Any style, drawn for you', description: 'One design built from your idea and reference images.' },
  { id: 'half-sleeve', code: 'CU-02', name: 'Half sleeve', category: 'custom', price: 700, from: true, size: 'Shoulder to elbow', specs: 'Multi-session, price per project', description: 'A flowing composition planned around your arm.' },
  { id: 'back-piece', code: 'CU-03', name: 'Large back piece', category: 'custom', price: 1200, from: true, size: 'Full back', specs: 'Multi-session, consultation first', description: 'Your biggest canvas, drawn and mapped in detail.', badge: 'Consultation' },
  { id: 'script', code: 'FN-01', name: 'Fine line script', category: 'fine-line', price: 70, from: true, size: 'Up to 6 cm', specs: 'Single needle, black ink', description: 'A word, date or name in delicate lettering.' },
  { id: 'botanical', code: 'FN-02', name: 'Botanical sprig', category: 'fine-line', price: 90, size: '7 cm', specs: 'Single needle, soft shading', description: 'An olive branch or wildflower with fine detail.' },
  { id: 'micro-symbol', code: 'FN-03', name: 'Micro symbol', category: 'fine-line', price: 60, size: 'Up to 3 cm', specs: 'Minimal and precise', description: 'A tiny star, moon or initial that stays crisp.' },
  { id: 'cover-small', code: 'CV-01', name: 'Small cover-up', category: 'cover-up', price: 200, from: true, size: 'Up to 12 cm', specs: 'Photo review included', description: 'We assess your old tattoo and design over it.' },
  { id: 'rework', code: 'CV-02', name: 'Refresh & rework', category: 'cover-up', price: 100, from: true, size: 'Any size', specs: 'Line and colour touch-up', description: 'Sharpen faded lines and revive tired colour.' },
  { id: 'balm', code: 'AC-01', name: 'Healing balm', category: 'aftercare', price: 12, size: '50 ml', specs: 'Fragrance-free, vegan', description: 'A light balm for the first two weeks of healing.' },
  { id: 'wash', code: 'AC-02', name: 'Gentle tattoo wash', category: 'aftercare', price: 10, size: '100 ml', specs: 'pH-balanced, unscented', description: 'Cleans fresh ink without stripping the skin.' },
]
export const imageFor = (p: Product): string | undefined =>
  asset(p.image) ?? (samples.length ? samples[PRODUCTS.indexOf(p) % samples.length] : undefined)
export const price = (p: Product) => `${p.from ? 'From ' : ''}${SHOP.currency}${p.price}`
export const mapsUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
