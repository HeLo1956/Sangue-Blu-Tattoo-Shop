import { CHANNELS, SHOP, mapsUrl } from '../Data'

export default function Contact() {
  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Contact</h1>
        <p className="lede">Message us first. It is the fastest way to book.</p>
      </div>
      <div className="split">
        <section className="stack" aria-label="Contact channels">
          {CHANNELS.map((c, i) => (
            <article key={c.id} className={`channel${i === 0 ? ' primary' : ''}`}>
              <h3>{c.name}</h3>
              <p className="handle">{c.handle}</p>
              <dl>
                <dt>Best for</dt><dd>{c.bestFor}</dd>
                <dt>Reply time</dt><dd>{c.reply}</dd>
              </dl>
              <a className="pill" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{c.action}</a>
            </article>
          ))}
        </section>
        <section className="stack" aria-label="Studio location">
          {SHOP.locations.map(l => (
            <article key={l.title} className="place">
              <h3>{l.title}</h3>
              <p>{l.address}</p>
              <p>{l.detail}</p>
              <a className="dir" href={mapsUrl(l.mapQuery)} target="_blank" rel="noreferrer">Get directions on Google Maps</a>
              <dl>{l.hours.map(h => <div key={h.days} style={{ display: 'contents' }}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}</dl>
            </article>
          ))}
          <article className="place">
            <h3>Good to know</h3>
            <ul className="notes">{SHOP.notes.map(n => <li key={n}>{n}</li>)}</ul>
          </article>
        </section>
      </div>
    </div>
  )
}
