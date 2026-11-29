import type { CSSProperties } from 'react'
import { PRODUCTS, CATEGORIES, CHANNELS, ICONS, imageFor, orderHref, price } from '../Data'

const vars = (o: Record<string, string>) => o as CSSProperties

export default function Catalog({ cat }: { cat?: string }) {
  const active = CATEGORIES.some(c => c.id === cat) ? cat : undefined
  const shown = CATEGORIES.filter(c => !active || c.id === active)
  const primary = CHANNELS[0].name

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Services</h1>
        <p className="lede">Every item has a code. Use it when you message us.</p>
        <nav className="chips" aria-label="Filter by category">
          <a className="chip" href="#/services" aria-current={!active ? 'true' : undefined}>All</a>
          {CATEGORIES.map(c => (
            <a key={c.id} className="chip" href={`#/services/${c.id}`} style={vars({ '--dot': c.dot })}
               aria-current={active === c.id ? 'true' : undefined}><i />{c.name}</a>
          ))}
        </nav>
      </div>

      {shown.map(c => {
        const Icon = ICONS[c.icon]
        const items = PRODUCTS.filter(p => p.category === c.id)
        return (
          <section key={c.id} className="group" aria-labelledby={`g-${c.id}`}>
            <div className="group-head">
              <span className="swatch" style={vars({ '--tint': c.bg, '--dot': c.heart })}><Icon size={24} weight="duotone" /></span>
              <div><h2 id={`g-${c.id}`}>{c.name}</h2><p>{c.blurb}</p></div>
            </div>
            <ul className="grid">
              {items.map(p => {
                const img = imageFor(p)
                return (
                  <li key={p.id} className="tag-wrap">
                    <article className="tag" style={vars({ '--tint': c.bg, '--dot': c.heart })}>
                      <span className="hole" aria-hidden="true" />
                      <div className="media">
                        {img ? <img src={img} alt={p.name} loading="lazy" /> : <Icon size={64} weight="duotone" />}
                        {p.badge && <span className="badge">{p.badge}</span>}
                      </div>
                      <div className="title-row"><h3>{p.name}</h3><span className="price">{price(p)}</span></div>
                      <p className="desc">{p.description}</p>
                      <p className="specs">{p.specs}</p>
                      <div className="meta"><span>Code {p.code}</span><span>{p.size}</span></div>
                      <a className="pill block" href={orderHref(p.code, p.name)} target="_blank" rel="noreferrer">Order {p.code} on {primary}</a>
                    </article>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}

      <section className="cta-band">
        <div>
          <h2>Have something else in mind?</h2>
          <p>Send us your idea and reference images on {primary}. We will reply with a plan and a quote.</p>
        </div>
        <a className="pill" href={orderHref()} target="_blank" rel="noreferrer">Request a custom piece</a>
      </section>
    </div>
  )
}
