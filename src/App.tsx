import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { CHANNELS, SHOP, orderHref } from './Data'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Contact from './pages/Contact'
import './App.css'

const parse = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)

export default function App() {
  const [parts, setParts] = useState(parse)
  useEffect(() => {
    const on = () => { setParts(parse()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const route = parts[0] ?? 'home'
  const skip = (e: MouseEvent) => { e.preventDefault(); document.getElementById('main')?.focus() }
  const link = (href: string, key: string, label: string) =>
    <a href={href} aria-current={route === key ? 'page' : undefined}>{label}</a>
  const h = SHOP.locations[0].hours

  return (
    <>
      <a className="skip" href="#main" onClick={skip}>Skip to content</a>
      <header className="site-header">
        <div className="wrap bar">
          <a className="brand" href="#/">{SHOP.name}</a>
          <nav className="nav" aria-label="Main">
            {link('#/', 'home', 'Home')}
            {link('#/services', 'services', 'Services')}
            {link('#/contact', 'contact', 'Contact')}
          </nav>
          <a className="pill" href={orderHref()} target="_blank" rel="noreferrer">Book a session</a>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {route === 'services' ? <Catalog cat={parts[1]} /> : route === 'contact' ? <Contact /> : <Home />}
      </main>
      <footer className="site-footer">
        <div className="wrap foot">
          <div>
            <h3>{SHOP.name}</h3>
            <p>{SHOP.locations[0].address}</p>
            <p className="tagline">{SHOP.tagline}</p>
          </div>
          <div>
            <h3>Hours</h3>
            <ul>{h.map(x => <li key={x.days}>{x.days}: {x.time}</li>)}</ul>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ul>{CHANNELS.map(c => <li key={c.id}><a href={c.href}>{c.name}: {c.handle}</a></li>)}</ul>
          </div>
        </div>
      </footer>
    </>
  )
}
