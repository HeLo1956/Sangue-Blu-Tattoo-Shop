import {
  CATEGORIES,
  CHANNELS,
  ICONS,
  PRODUCTS,
  orderHref,
  price,
  resolveProductImage,
} from '../data'

export default function Catalog({ cat }: { cat?: string }) {
  const active = CATEGORIES.some(c => c.id === cat) ? cat : undefined
  const shown = CATEGORIES.filter(c => !active || c.id === active)
  const primaryChannel = CHANNELS[0].name

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 pt-12 pb-20">
      {/* Header & Swipeable Placement Filter */}
      <div className="pb-8 border-b border-stem/10 space-y-6">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tagline">
            Placements & Studio Menu
          </p>
          <h1 className="text-3xl sm:text-5xl text-stem tracking-tight">
            Studio Menu
          </h1>
          <p className="text-sm sm:text-base text-stem-soft leading-relaxed">
            Browse sessions by body placement or aftercare essentials. Each
            option attaches its reference code automatically when you message us.
          </p>
        </div>

        <nav
          aria-label="Filter by placement"
          className="flex items-center gap-2.5 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 py-1"
        >
          <a
            href="#/services"
            aria-current={!active ? 'true' : undefined}
            className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors border ${
              !active
                ? 'bg-stem text-paper border-stem'
                : 'bg-paper text-stem border-stem/15 hover:border-stem/40'
            }`}
          >
            All Placements
          </a>
          {CATEGORIES.map(c => {
            const isCurrent = active === c.id
            return (
              <a
                key={c.id}
                href={`#/services/${c.id}`}
                aria-current={isCurrent ? 'true' : undefined}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors border ${
                  isCurrent
                    ? 'bg-stem text-paper border-stem'
                    : 'bg-paper text-stem border-stem/15 hover:border-stem/40'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: isCurrent ? '#C2A570' : c.dot }}
                  aria-hidden="true"
                />
                <span>{c.name}</span>
              </a>
            )
          })}
        </nav>
      </div>

      {/* Placement Sections */}
      <div className="divide-y divide-stem/10">
        {shown.map(category => {
          const Icon = ICONS[category.icon]
          const items = PRODUCTS.filter(p => p.category === category.id)

          return (
            <section
              key={category.id}
              aria-labelledby={`group-${category.id}`}
              className="py-12 sm:py-16"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
                <div>
                  <h2 id={`group-${category.id}`} className="text-2xl sm:text-3xl text-stem">
                    {category.name}
                  </h2>
                  <p className="text-sm text-stem-soft mt-1">{category.blurb}</p>
                </div>
                <span className="text-xs uppercase tracking-widest text-stem-soft">
                  {items.length} {items.length === 1 ? 'Option' : 'Options'}
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map(product => {
                  const img = resolveProductImage(product)
                  return (
                    <li key={product.id}>
                      <article className="h-full flex flex-col bg-paper border border-stem/10 transition-colors hover:border-tagline/40">
                        {img ? (
                          <div
                            className="relative aspect-square overflow-hidden"
                            style={{ backgroundColor: category.bg }}
                          >
                            <img
                              src={img}
                              alt={product.name}
                              loading="lazy"
                              className="h-full w-full object-cover object-center"
                            />
                            {product.badge && (
                              <span className="absolute top-3 left-3 rounded-full bg-stem/90 px-3 py-1 text-[11px] font-medium tracking-wide text-paper">
                                {product.badge}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="px-5 sm:px-6 pt-5 sm:pt-6 flex items-center justify-between">
                            <span
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                              style={{
                                backgroundColor: category.bg,
                                color: category.heart,
                              }}
                            >
                              <Icon size={20} weight="light" />
                            </span>
                            {product.badge && (
                              <span className="rounded-full bg-stem/90 px-3 py-1 text-[11px] font-medium tracking-wide text-paper">
                                {product.badge}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="flex-1 p-5 sm:p-6 flex flex-col">
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="font-serif text-xl text-stem">
                              {product.name}
                            </h3>
                            <span className="text-base font-semibold tabular-nums text-stem shrink-0">
                              {price(product)}
                            </span>
                          </div>

                          <p className="mt-2 text-sm text-stem-soft leading-relaxed">
                            {product.description}
                          </p>

                          <p className="mt-2 text-xs font-medium text-tagline">
                            {product.specs}
                          </p>

                          <div className="mt-auto pt-5">
                            <div className="flex items-center justify-between text-xs text-stem-soft py-2.5 border-t border-stem/10 mb-4">
                              <span>{product.size}</span>
                              <span className="tabular-nums">Ref. {product.code}</span>
                            </div>

                            <a
                              href={orderHref(product.code, product.name)}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center w-full min-h-[44px] rounded-full bg-stem px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-tagline"
                            >
                              Book This Option
                            </a>
                          </div>
                        </div>
                      </article>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>

      {/* Custom Request Banner */}
      <section className="mt-6 bg-paper border border-stem/10 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-peony">
            Bespoke Projects
          </p>
          <h2 className="text-2xl sm:text-3xl text-stem">
            Have another placement in mind?
          </h2>
          <p className="text-sm text-stem-soft leading-relaxed">
            Share your placement, approximate size, and reference images via{' '}
            {primaryChannel}. We will reply with a tailored plan and quote.
          </p>
        </div>

        <a
          href={orderHref()}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-peony px-7 py-3 min-h-[46px] w-full md:w-auto shrink-0 text-sm font-semibold text-stem transition-colors hover:bg-stem hover:text-paper"
        >
          Request a Custom Quote
        </a>
      </section>
    </div>
  )
}