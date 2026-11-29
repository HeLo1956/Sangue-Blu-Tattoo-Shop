import type { CSSProperties } from 'react'
import { PenNib } from '@phosphor-icons/react'
import { CATEGORIES, ICONS, PRODUCTS, SHOP, orderHref } from '../Data'

const vars = (o: Record<string, string>) => o as CSSProperties
const h0 = SHOP.locations[0].hours

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <h1>{SHOP.tagline}</h1>
          <p className="sub">Tell us your idea, pick a design or bring a reference. We message you back to plan your session in Rome.</p>
          <div className="actions">
            <a className="pill" href={orderHref()} target="_blank" rel="noreferrer">Book a session</a>
            <a className="pill ghost" href="#/services">Browse services</a>
          </div>
          <p className="hours-line">{h0[0].days}: {h0[0].time}. {h0[1].days}: {h0[1].time}. {h0[2].days}: {h0[2].time}.</p>
        </div>
        <div className="hero-art">
          {SHOP.logo
            ? <img className="logo" src={SHOP.logo} alt={`${SHOP.name} logo`} />
            : <div className="arch" aria-hidden="true"><PenNib size={96} weight="duotone" /></div>}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="cats">
        <h2 id="cats">Browse by category</h2>
        <p className="lede">Find a flash design or start a custom piece.</p>
        <div className="cat-list">
          {CATEGORIES.map(c => {
            const Icon = ICONS[c.icon]
            const n = PRODUCTS.filter(p => p.category === c.id).length
            return (
              <a key={c.id} className="cat-row" href={`#/services/${c.id}`} style={vars({ '--row-bg': c.bg })}>
                <span className="swatch" style={vars({ '--tint': c.bg, '--dot': c.heart })}><Icon size={28} weight="duotone" /></span>
                <span><h3>{c.name}</h3><p>{c.blurb}</p></span>
                <span className="count">{n} {n === 1 ? 'item' : 'items'}</span>
              </a>
            )
          })}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="how">
        <h2 id="how">How to order</h2>
        <p className="lede">Three steps from idea to session.</p>
        <ol className="steps">
          <li><h3>Pick an item</h3><p>Choose a design or service and note its code, like FL-01.</p></li>
          <li><h3>Send us a message</h3><p>Message us on Instagram DM or phone with your preferred date and placement.</p></li>
          <li><h3>Confirm and pay</h3><p>We confirm your total and the deposit that secures your date.</p></li>
        </ol>
      </section>
    </>
  )
}
