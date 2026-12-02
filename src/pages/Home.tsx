import {
  ArrowUpRight,
  Compass,
  PenNib,
  ShieldCheck,
  Sparkle,
} from '@phosphor-icons/react'
import {
  CATEGORIES,
  ICONS,
  PRODUCTS,
  SHOP,
  orderHref,
  price,
  resolveProductImage,
} from '../data'

const ETHOS_PILLARS = [
  {
    icon: PenNib,
    title: 'Bespoke Linework',
    text: 'Every custom piece is drawn to follow your anatomy and placement.',
  },
  {
    icon: ShieldCheck,
    title: 'Sterile Single-Use',
    text: 'Hospital-grade hygiene protocols and certified European pigments.',
  },
  {
    icon: Compass,
    title: 'Clear Quotes First',
    text: 'Size, placement, and total pricing confirmed transparently before we begin.',
  },
  {
    icon: Sparkle,
    title: 'Guided Aftercare',
    text: 'Dedicated healing instructions and curated vegan balms for lasting clarity.',
  },
]

export default function Home() {
  const studio = SHOP.locations[0]
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 3)

  return (
    <div>
      {/* 1. Split Hero */}
      <section className="mx-auto max-w-5xl px-5 sm:px-8 pt-8 pb-12 sm:pt-12 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-stem-soft">
              <span>Rome Studio</span>
              <span className="h-px w-8 bg-stem/20" aria-hidden="true" />
              <span className="text-peony">Walk-Ins & Custom</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-[2.85rem] leading-[1.08] tracking-tight text-stem text-balance">
              Un ricordo, una scelta, un segno.{' '}
              <span className="text-tagline">Il tuo segno.</span>
            </h1>

            <p className="text-sm sm:text-[15px] text-stem-soft max-w-md leading-relaxed">
              Tell us your idea, explore works by body placement, or bring a
              reference. We reply directly to plan and quote your session in Rome.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={orderHref()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-peony px-6 py-2 min-h-[40px] w-full sm:w-auto text-xs sm:text-sm font-medium text-stem transition-colors hover:bg-stem hover:text-paper"
              >
                Book a Session
              </a>
              <a
                href="#/services"
                className="inline-flex items-center justify-center rounded-full border border-stem/20 bg-paper/65 px-6 py-2 min-h-[40px] w-full sm:w-auto text-xs sm:text-sm font-medium text-stem transition-colors hover:border-stem hover:bg-paper"
              >
                Explore Placements
              </a>
            </div>

            <div className="pt-4 border-t border-stem/10 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-md">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-stem-soft">
                  Opening Hours
                </p>
                <p className="mt-1 text-xs text-stem">
                  {studio.hours[0].days}: {studio.hours[0].time}
                </p>
                <p className="text-xs text-stem-soft">
                  {studio.hours[1].days}: {studio.hours[1].time}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-stem-soft">
                  Consultations
                </p>
                <p className="mt-1 text-xs text-stem">
                  Direct quotes via WhatsApp & DM
                </p>
                <p className="text-xs text-stem-soft">
                  Walk-in consults welcome in Rome
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            {SHOP.logo ? (
              <img
                src={SHOP.logo}
                alt={`${SHOP.name} crest`}
                className="w-full max-w-[250px] sm:max-w-[310px] md:max-w-[330px] aspect-square rounded-full object-cover shadow-[0_18px_40px_-18px_rgba(23,43,70,0.28)]"
              />
            ) : (
              <div className="py-12 flex items-center justify-center text-stem/80">
                <PenNib size={112} weight="thin" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Selected Works / Clean Editorial Gallery */}
      <section
        aria-labelledby="featured-heading"
        className="mx-auto max-w-5xl px-5 sm:px-8 pt-6 pb-20 sm:pt-8 sm:pb-24"
      >
        <div className="text-center max-w-lg mx-auto mb-9 space-y-1.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-peony">
            Studio Archive
          </p>
          <h2 id="featured-heading" className="text-2xl sm:text-3xl text-stem">
            Selected Works & Placements
          </h2>
          <p className="text-xs sm:text-sm text-stem-soft">
            Recent studio sessions tailored to arm, chest, and leg anatomy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featured.map(item => {
            const img = resolveProductImage(item)
            const cat = CATEGORIES.find(c => c.id === item.category)
            const FallbackIcon = cat ? ICONS[cat.icon] : PenNib

            return (
              <a
                key={item.id}
                href={`#/services/${item.category}`}
                className="group block space-y-3"
              >
                <div className="aspect-square overflow-hidden bg-paper border border-stem/10 transition-colors group-hover:border-tagline/50">
                  {img ? (
                    <img
                      src={img}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-103"
                    />
                  ) : (
                    <div
                      className="h-full w-full flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-103"
                      style={{
                        backgroundColor: cat?.bg ?? '#E3ECF5',
                        color: cat?.heart ?? '#172B46',
                      }}
                    >
                      <FallbackIcon size={56} weight="light" />
                    </div>
                  )}
                </div>

                <div className="flex items-start justify-between gap-4 pt-0.5">
                  <div>
                    <h3 className="font-sans text-sm sm:text-[15px] font-medium text-stem group-hover:text-tagline transition-colors leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-stem-soft mt-0.5">
                      {item.size} · Ref. {item.code}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm font-medium tabular-nums text-stem shrink-0 text-right">
                    {price(item)}
                  </span>
                </div>
              </a>
            )
          })}
        </div>
      </section>

      {/* 3. Brand Ethos Strip */}
      <section className="bg-paper border-y border-stem/10">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tagline">
              The Craft
            </p>
            <h2 className="text-3xl sm:text-4xl text-stem leading-tight">
              Quiet precision, built to age gracefully on skin.
            </h2>
            <p className="text-sm sm:text-base text-stem-soft leading-relaxed">
              From delicate single-needle botanicals to bold anatomical chest and
              leg pieces, every session begins with an unhurried conversation
              about proportion, flow, and longevity.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {ETHOS_PILLARS.map(pillar => {
              const Icon = pillar.icon
              return (
                <div key={pillar.title} className="space-y-2.5">
                  <Icon size={28} weight="light" className="text-tagline" />
                  <h3 className="font-serif text-lg text-stem">{pillar.title}</h3>
                  <p className="text-sm text-stem-soft leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Category Index */}
      <section
        aria-labelledby="categories-heading"
        className="mx-auto max-w-5xl px-5 sm:px-8 py-16 sm:py-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stem-soft">
              Studio Portfolio & Menu
            </p>
            <h2 id="categories-heading" className="text-3xl sm:text-4xl text-stem mt-1.5">
              Browse by Placement
            </h2>
          </div>
          <a
            href="#/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-tagline hover:text-stem transition-colors"
          >
            <span>View full catalog</span>
            <ArrowUpRight size={16} weight="regular" />
          </a>
        </div>

        <div className="border-y border-stem/10 divide-y divide-stem/10">
          {CATEGORIES.map(category => {
            const count = PRODUCTS.filter(p => p.category === category.id).length
            return (
              <a
                key={category.id}
                href={`#/services/${category.id}`}
                className="group py-6 sm:py-7 px-2 flex items-center justify-between gap-6 transition-colors hover:bg-paper/70"
              >
                <div className="min-w-0 flex-1 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 items-baseline">
                  <h3 className="md:col-span-4 font-serif text-xl sm:text-2xl text-stem group-hover:text-tagline transition-colors">
                    {category.name}
                  </h3>
                  <p className="md:col-span-8 text-sm text-stem-soft truncate sm:whitespace-normal">
                    {category.blurb}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-xs sm:text-sm tabular-nums text-stem-soft">
                    {count} {count === 1 ? 'option' : 'options'}
                  </span>
                  <ArrowUpRight
                    size={20}
                    weight="light"
                    className="text-stem-soft transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-stem"
                  />
                </div>
              </a>
            )
          })}
        </div>
      </section>
    </div>
  )
}