import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { CHANNELS, SHOP, mapsUrl, orderHref } from './data'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Contact from './pages/Contact'

const parse = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)

export default function App() {
  const [parts, setParts] = useState(parse)

  useEffect(() => {
    const onHash = () => {
      setParts(parse())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const route = parts[0] ?? 'home'
  const skip = (e: MouseEvent) => {
    e.preventDefault()
    document.getElementById('main')?.focus()
  }

  const navLink = (href: string, key: string, label: string) => {
    const active = route === key
    return (
      <a
        href={href}
        aria-current={active ? 'page' : undefined}
        className={`py-1 text-sm font-medium transition-colors border-b ${
          active
            ? 'text-stem border-stem'
            : 'text-stem-soft border-transparent hover:text-stem'
        }`}
      >
        {label}
      </a>
    )
  }

  const hours = SHOP.locations[0].hours

  return (
    <div className="min-h-screen flex flex-col bg-chalk text-stem relative overflow-x-hidden">
      {/* Organic displaced Carrara marble fissure embedded in the alabaster canvas */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 920"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 w-full h-[900px] z-0"
      >
        <defs>
          <filter id="carrara-fracture" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.011 0.016"
              numOctaves="5"
              seed="19"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="68"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
          </filter>
          <filter id="carrara-halo" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.011 0.016"
              numOctaves="5"
              seed="19"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="72"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feGaussianBlur in="displaced" stdDeviation="6" />
          </filter>
          <linearGradient id="vein-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6E8BA8" stopOpacity="0.18" />
            <stop offset="40%" stopColor="#4F7499" stopOpacity="0.32" />
            <stop offset="75%" stopColor="#3B6FA6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#5B7E9E" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Soft mineral diffusion halo */}
        <g filter="url(#carrara-halo)" opacity="0.22">
          <path
            d="M -60 880 L 1460 -40"
            fill="none"
            stroke="#5E83A8"
            strokeWidth="14"
          />
        </g>

        {/* Crisp jagged Carrara stone veins */}
        <g filter="url(#carrara-fracture)">
          {/* Main diagonal fissure */}
          <path
            d="M -60 880 L 1460 -40"
            fill="none"
            stroke="url(#vein-grad)"
            strokeWidth="2.1"
          />
          {/* Branching upper-right fork */}
          <path
            d="M 880 325 L 1420 210"
            fill="none"
            stroke="#4F7499"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          {/* Branching lower-left fork */}
          <path
            d="M 110 810 L 420 585"
            fill="none"
            stroke="#4F7499"
            strokeOpacity="0.20"
            strokeWidth="1.15"
          />
          {/* Fine parallel hairline crack */}
          <path
            d="M 540 530 L 1180 120"
            fill="none"
            stroke="#172B46"
            strokeOpacity="0.11"
            strokeWidth="0.7"
          />
        </g>
      </svg>

      <a
        href="#main"
        onClick={skip}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-stem focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 bg-chalk/70 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#/" className="flex items-center gap-2.5 shrink-0">
            {SHOP.logo && (
              <img
                src={SHOP.logo}
                alt={`${SHOP.name} logo`}
                className="h-6 w-6 rounded-full object-cover"
              />
            )}
            <span className="font-serif text-base sm:text-lg tracking-tight text-stem">
              {SHOP.name}
            </span>
          </a>

          <nav aria-label="Main" className="hidden md:flex items-center gap-8">
            {navLink('#/', 'home', 'Studio')}
            {navLink('#/services', 'services', 'Services')}
            {navLink('#/contact', 'contact', 'Contact')}
          </nav>

          <a
            href={orderHref()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-stem/35 bg-paper/75 px-4 py-1.5 text-xs font-medium text-stem transition-colors hover:bg-stem hover:text-paper hover:border-stem"
          >
            Book a Session
          </a>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex md:hidden items-center justify-center gap-7 px-5 py-2.5 border-t border-stem/10"
        >
          {navLink('#/', 'home', 'Studio')}
          {navLink('#/services', 'services', 'Services')}
          {navLink('#/contact', 'contact', 'Contact')}
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="flex-1 outline-none relative z-10">
        {route === 'services' ? (
          <Catalog cat={parts[1]} />
        ) : route === 'contact' ? (
          <Contact />
        ) : (
          <Home />
        )}
      </main>

      <footer className="border-t border-stem/10 bg-chalk relative z-10">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              {SHOP.logo && (
                <img
                  src={SHOP.logo}
                  alt=""
                  className="h-7 w-7 rounded-full object-cover"
                />
              )}
              <span className="font-serif text-lg text-stem">{SHOP.name}</span>
            </div>
            <p className="text-sm text-stem-soft max-w-sm leading-relaxed">
              {SHOP.locations[0].address}
            </p>
            <p className="font-serif text-sm text-tagline pt-1">{SHOP.tagline}</p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-stem-soft">
              Studio Hours
            </h3>
            <ul className="space-y-1.5 text-sm text-stem">
              {hours.map(item => (
                <li key={item.days} className="flex justify-between max-w-xs gap-4">
                  <span className="text-stem-soft">{item.days}</span>
                  <span className="tabular-nums">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-stem-soft">
              Direct Desk
            </h3>
            <ul className="space-y-2 text-sm">
              {CHANNELS.map(c => (
                <li key={c.id}>
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="text-stem hover:text-tagline transition-colors underline underline-offset-4 decoration-stem/20"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={mapsUrl(SHOP.locations[0].mapQuery)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-stem-soft hover:text-stem transition-colors underline underline-offset-4 decoration-stem/20"
                >
                  Open in Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}