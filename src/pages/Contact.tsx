import { ArrowUpRight } from '@phosphor-icons/react'
import { CHANNELS, SHOP, mapsUrl } from '../data'

export default function Contact() {
  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 pt-12 pb-24">
      <div className="pb-10 border-b border-stem/10 max-w-2xl space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tagline">
          Appointments & Inquiries
        </p>
        <h1 className="text-3xl sm:text-5xl text-stem tracking-tight">
          Contact the Studio
        </h1>
        <p className="text-sm sm:text-base text-stem-soft leading-relaxed">
          Message us first with your idea, placement, and preferred dates—it is
          the fastest way to confirm availability and pricing.
        </p>
      </div>

      <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Column: Hairline-divided Booking Channels */}
        <section
          aria-label="Booking channels"
          className="lg:col-span-7 border-y border-stem/10 divide-y divide-stem/10"
        >
          {CHANNELS.map((channel, index) => {
            const isPrimary = index === 0
            return (
              <article key={channel.id} className="py-8 first:pt-6 last:pb-6 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-peony">
                      {isPrimary ? 'Preferred Channel' : 'Direct Line'}
                    </span>
                    <h2 className="font-serif text-2xl text-stem mt-1">
                      {channel.name}
                    </h2>
                  </div>
                  <span className="text-sm font-medium text-stem tabular-nums">
                    {channel.handle}
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-1">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-stem-soft">
                      Best for
                    </dt>
                    <dd className="mt-1 text-stem">{channel.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-stem-soft">
                      Typical response
                    </dt>
                    <dd className="mt-1 text-stem">{channel.reply}</dd>
                  </div>
                </dl>

                <div className="pt-2">
                  <a
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className={`inline-flex items-center justify-center rounded-full px-6 py-3 min-h-[46px] w-full sm:w-auto text-sm font-medium transition-colors ${
                      isPrimary
                        ? 'bg-stem text-paper hover:bg-tagline'
                        : 'border border-stem/25 text-stem hover:border-stem hover:bg-stem/5'
                    }`}
                  >
                    {channel.action}
                  </a>
                </div>
              </article>
            )
          })}
        </section>

        {/* Right Column: Location, Hours & Studio Notes */}
        <aside aria-label="Studio location and guidelines" className="lg:col-span-5 space-y-6">
          {SHOP.locations.map(location => (
            <article
              key={location.title}
              className="bg-paper border border-stem/10 p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tagline">
                  Location
                </p>
                <h2 className="font-serif text-2xl text-stem">
                  {location.title}
                </h2>
                <p className="text-sm text-stem leading-relaxed pt-1">
                  {location.address}
                </p>
                <p className="text-sm text-stem-soft">{location.detail}</p>
              </div>

              <a
                href={mapsUrl(location.mapQuery)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-tagline hover:text-stem transition-colors"
              >
                <span>Open directions on Google Maps</span>
                <ArrowUpRight size={16} />
              </a>

              <div className="pt-4 border-t border-stem/10">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-stem-soft mb-3">
                  Opening Hours
                </h3>
                <dl className="space-y-2 text-sm">
                  {location.hours.map(h => (
                    <div key={h.days} className="flex justify-between gap-4">
                      <dt className="text-stem-soft">{h.days}</dt>
                      <dd className="text-stem tabular-nums">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}

          <article className="bg-paper border border-stem/10 p-6 sm:p-8 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-stem-soft">
              Before Your Session
            </h3>
            <ul className="space-y-2.5 text-sm text-stem-soft leading-relaxed">
              {SHOP.notes.map(note => (
                <li key={note} className="flex gap-2.5">
                  <span className="text-peony select-none">—</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </article>
        </aside>
      </div>
    </div>
  )
}