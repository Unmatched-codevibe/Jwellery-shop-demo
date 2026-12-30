import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Heart, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { products as localProducts } from './catalog.js';
import './styles.css';

const money = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
const photo = (id, width = 750) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const localToday = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const isStaticDemo = !['localhost', '127.0.0.1'].includes(location.hostname);
const readLocalArray = (key) => { try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };

function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState(() => readLocalArray('mahalakshmi-cart'));
  const [saved, setSaved] = useState(() => readLocalArray('mahalakshmi-wishlist'));
  const [drawer, setDrawer] = useState(false);
  const [booking, setBooking] = useState(false);
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams({ category, q: search });
    fetch(`/api/products?${params}`).then((r) => { if (!r.ok) throw new Error(); return r.json(); }).then(setProducts).catch(() => setProducts(localProducts.filter((product) => (category === 'All' || product.category === category) && (!search || `${product.name} ${product.category} ${product.metal}`.toLowerCase().includes(search.toLowerCase())))));
  }, [category, search]);

  useEffect(() => { localStorage.setItem('mahalakshmi-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('mahalakshmi-wishlist', JSON.stringify(saved)); }, [saved]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 3600);
    return () => clearTimeout(timer);
  }, [notice]);

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);
  const addToBag = (product) => {
    setCart((items) => {
      const found = items.find((item) => item.id === product.id);
      return found ? items.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item) : [...items, { ...product, qty: 1 }];
    });
    setNotice(`${product.name} added to your bag`);
  };
  const updateQty = (id, amount) => setCart((items) => items.map((item) => item.id === id ? { ...item, qty: item.qty + amount } : item).filter((item) => item.qty > 0));
  const toggleSaved = (id) => setSaved((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);

  async function submitAppointment(event) {
    event.preventDefault();
    if (isStaticDemo) { setBooking(false); setNotice('Online demo: your request was not sent or saved.'); return; }
    setSending(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/appointments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(form)) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Please try again.');
      setBooking(false);
      setNotice(result.message);
    } catch (error) { setNotice(error.message || 'Could not send your request.'); }
    finally { setSending(false); }
  }

  return <>
    <div className="announcement"><Sparkles size={14} strokeWidth={1.6} /> South Indian soul, heirloom details, and gold made to be treasured <span className="announcement-link">Discover more <ArrowRight size={13} /></span></div>
    <header className="header">
      <button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      <a className="brand" href="#home" aria-label="Mahalakshmi Jewellers home"><img className="brand-symbol" src="./lakshmi-mark.svg" alt="Lakshmi seated on a lotus in gold" /><span><strong>MAHALAKSHMI</strong><small>JEWELLERS &amp; CO.</small></span></a>
      <nav className={menu ? 'main-nav open' : 'main-nav'}>
        <a href="#collections" onClick={() => setMenu(false)}>Collections</a><a href="#story" onClick={() => setMenu(false)}>Our story</a><a href="#craft" onClick={() => setMenu(false)}>The craft</a><a href="#visit" onClick={() => setMenu(false)}>Visit us</a>
      </nav>
      <div className="header-actions"><label className="search-box"><Search size={17} /><input aria-label="Search jewellery" placeholder="Search pieces" value={search} onChange={(e) => { setSearch(e.target.value); document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} /><span className="search-shortcut">⌘ K</span></label><button className="icon-button saved-button" aria-label={`${saved.length} saved items`} onClick={() => { setCategory('All'); setNotice(saved.length ? `${saved.length} piece${saved.length === 1 ? '' : 's'} in your wish list` : 'Tap a heart to save a piece'); }}><Heart size={19} />{saved.length > 0 && <b>{saved.length}</b>}</button><button className="icon-button bag-button" aria-label={`Shopping bag with ${cart.length} items`} onClick={() => setDrawer(true)}><ShoppingBag size={19} />{cart.length > 0 && <b>{cart.reduce((n, item) => n + item.qty, 0)}</b>}</button></div>
    </header>

    <main>
      <section className="hero" id="home">
        <img className="hero-image" src="./showroom.png" alt="The warmly lit Mahalakshmi Jewellers showroom with red and gold detailing" />
        <div className="hero-shade" />
        <div className="hero-content"><div className="eyebrow light"><span /> A HOUSE OF HEIRLOOMS <span /></div><h1>Made for the<br /><em>moments</em> you keep.</h1><p>Jewellery with a little more meaning.<br />Hand-finished, forever treasured.</p><a className="button gold-button" href="#collections">Explore the collection <ArrowRight size={16} /></a></div>
        <div className="hero-caption"><span>01 / 04</span><span className="caption-line" /><span>THE MAHALAKSHMI EXPERIENCE</span></div>
        <a className="scroll-cue" href="#collections"><ArrowDown size={15} /> SCROLL TO DISCOVER</a>
        <div className="hero-seal"><span>EST.</span><strong>1998</strong><small>BY APPOINTMENT<br />&amp; BY HEART</small></div>
      </section>

      <div className="trust-strip"><div><span className="trust-icon">✧</span><span>22-carat gold<br /><small>Rich, warm finish</small></span></div><div><span className="trust-icon">◌</span><span>Fine-cut diamonds<br /><small>Made to catch the light</small></span></div><div><span className="trust-icon">⌂</span><span>South Indian roots<br /><small>Since 1998</small></span></div><div><span className="trust-icon">♡</span><span>Heirloom details<br /><small>Made to be treasured</small></span></div></div>

      <div className="heritage-ribbon" aria-label="South Indian design inspiration"><span className="heritage-ornament" aria-hidden="true">✥</span><span className="heritage-copy"><strong>SOUTHERN ROOTS, TIMELESS CRAFT</strong><small>Temple-carved forms · Kolam-inspired lines · Heirlooms for every celebration</small></span><span className="heritage-ornament" aria-hidden="true">✥</span></div>

      <section className="collections section-wrap" id="collections">
        <div className="section-heading"><div><div className="eyebrow"><span /> THE EDIT <span /></div><h2>Pieces to <em>cherish.</em></h2><p>Little details. Lasting feelings. Find the one that feels like you.</p></div><a className="text-link" href="#craft">Our promise <ArrowUpRight size={16} /></a></div>
        <div className="collection-controls"><div className="filters" role="tablist" aria-label="Filter by jewellery type">{['All', 'Necklaces', 'Earrings', 'Bangles', 'Pendants', 'Rings'].map((item) => <button key={item} role="tab" aria-selected={category === item} className={category === item ? 'filter active' : 'filter'} onClick={() => setCategory(item)}>{item}</button>)}</div><button className="sort-button" onClick={() => setNotice('Showing our most-loved pieces first')}>Featured <ChevronDown size={15} /></button></div>
        <div className="product-grid">{products.map((product, index) => <article className="product-card" key={product.id} style={{ '--delay': `${index * 45}ms` }}><div className="product-image-wrap"><img src={photo(product.image)} alt={product.name} loading="lazy" /><span className="product-tag">{product.tag || product.category}</span><button className={saved.includes(product.id) ? 'heart-btn chosen' : 'heart-btn'} aria-label={saved.includes(product.id) ? `Remove ${product.name} from wishlist` : `Save ${product.name}`} onClick={() => toggleSaved(product.id)}><Heart size={18} fill={saved.includes(product.id) ? 'currentColor' : 'none'} /></button><button className="quick-add" onClick={() => addToBag(product)}>Add to bag <Plus size={15} /></button></div><div className="product-meta"><div><h3>{product.name}</h3><p>{product.metal}</p></div><strong>{money(product.price)}</strong></div></article>)}</div>
        {products.length === 0 && <div className="empty-state">No pieces found. Try another search or collection.</div>}
        <div className="collection-foot"><span>Thoughtfully made. Meant to be yours.</span><button className="button outline-button" onClick={() => { setCategory('All'); setSearch(''); }}>View all pieces <ArrowRight size={16} /></button></div>
      </section>

      <section className="story" id="story"><div className="story-photo"><img src={photo('photo-1605100804763-247f67b3557e', 1200)} alt="A close detail of a carefully crafted gold ring" loading="lazy" /><div className="story-stamp">OUR<br /><b>LEGACY</b><br />✧</div></div><div className="story-copy"><div className="eyebrow"><span /> SINCE 1998 <span /></div><h2>Some things are<br />worth <em>passing on.</em></h2><p>Our story began in 1998 with a love for jewellery meant to be cherished for years. At the workbench, our artisans shape and finish 22-carat gold by hand, then bring it to life with carefully selected, fine-cut diamonds. Each stone is set with care so its brilliance shines through in a piece that feels balanced, beautiful, and made to last.</p><a className="text-link" href="#craft">The way we make it <ArrowUpRight size={16} /></a><div className="signature">With love, <span>Mahalakshmi family</span></div></div></section>

      <section className="craft section-wrap" id="craft"><div className="craft-heading"><div className="eyebrow"><span /> THE MAHALAKSHMI DIFFERENCE <span /></div><h2>Beautifully made.<br /><em>Honestly yours.</em></h2></div><div className="craft-cards"><div><span>01</span><h3>Made to mean more</h3><p>Each piece begins with a story, then takes shape in the hands of artisans who know their craft by heart.</p></div><div><span>02</span><h3>Every detail, considered</h3><p>22-carat gold and fine-cut diamonds, balanced with a considered finish and South Indian inspiration.</p></div><div><span>03</span><h3>Here for the long run</h3><p>Designed for comfort, balance, and the moments you will want to remember for years to come.</p></div></div></section>

      <section className="visit" id="visit"><div className="visit-bg" /><div className="visit-content"><div className="eyebrow light"><span /> COME SAY HELLO <span /></div><h2>There's nothing<br />like seeing it <em>in person.</em></h2><p>Take your time. Try on a favourite. Let us help you find the one.</p><button className="button gold-button" onClick={() => setBooking(true)}>Plan your visit <ArrowRight size={16} /></button><div className="visit-address"><span>MAHALAKSHMI JEWELLERS &amp; CO.</span><span>SHOWROOM VISITS BY APPOINTMENT</span><span>Share your preferred date and we will help plan your visit</span></div></div><div className="visit-side">✧<span>YOU'RE<br />ALWAYS<br />WELCOME</span></div></section>
    </main>

    <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="#home"><img className="brand-symbol" src="./lakshmi-mark.svg" alt="Lakshmi seated on a lotus in gold" /><span><strong>MAHALAKSHMI</strong><small>JEWELLERS &amp; CO.</small></span></a><p>A legacy, in every detail.<br />Made with love.</p><div className="footer-links"><a href="#collections">Shop all</a><a href="#story">Our story</a><a href="#craft">Care &amp; craft</a><a href="#visit">Contact</a></div><div className="newsletter"><label htmlFor="newsletter-email">A little note from us, now and then.</label><form onSubmit={async (e) => { e.preventDefault(); const form = e.currentTarget; const email = new FormData(form).get('email'); if (isStaticDemo) { setNotice('Online demo: your email was not saved.'); form.reset(); return; } try { const response = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) }); const result = await response.json(); if (!response.ok) throw new Error(result.message); setNotice(result.message); form.reset(); } catch (error) { setNotice(error.message || 'Could not save your email.'); } }}><input id="newsletter-email" name="email" type="email" required placeholder="Your email address" /><button aria-label="Subscribe"><ArrowRight size={18} /></button></form></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Mahalakshmi Jewellers &amp; Co.</span><span>Crafted with care, worn with love.</span><span>South Indian roots · 22-carat gold · fine-cut diamonds</span></div></footer>

    {notice && <div className="toast" role="status"><Check size={17} />{notice}<button aria-label="Dismiss" onClick={() => setNotice('')}><X size={15} /></button></div>}
    {drawer && <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && setDrawer(false)}><aside className="drawer"><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your bag <small>({cart.reduce((n, item) => n + item.qty, 0)})</small></h2></div><button className="icon-button" aria-label="Close bag" onClick={() => setDrawer(false)}><X /></button></div>{cart.length ? <><div className="bag-items">{cart.map((item) => <div className="bag-item" key={item.id}><img src={photo(item.image, 220)} alt="" /><div className="bag-copy"><h3>{item.name}</h3><span>{item.metal}</span><strong>{money(item.price)}</strong><div className="quantity"><button aria-label="Remove one" onClick={() => updateQty(item.id, -1)}><Minus size={13} /></button><span>{item.qty}</span><button aria-label="Add one" onClick={() => updateQty(item.id, 1)}><Plus size={13} /></button></div></div></div>)}</div><div className="bag-bottom"><div><span>Subtotal</span><strong>{money(total)}</strong></div><small>Shipping and any applicable taxes are calculated at checkout.</small><button className="button gold-button full-button" onClick={() => { setDrawer(false); setBooking(true); }}>Request a purchase consultation <ArrowRight size={16} /></button></div></> : <div className="bag-empty"><span>✧</span><h3>A little room for something lovely.</h3><p>Your bag is waiting for the piece that feels like you.</p><button className="button outline-button" onClick={() => { setDrawer(false); document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth' }); }}>Explore the collection <ArrowRight size={16} /></button></div>}</aside></div>}
    {booking && <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && setBooking(false)}><div className="booking-modal"><button className="icon-button modal-close" aria-label="Close" onClick={() => setBooking(false)}><X /></button><div className="eyebrow"><span /> YOUR VISIT, YOUR WAY <span /></div><h2>Let's make a little <em>time.</em></h2><p>Tell us what works for you. We will save your preferred date with the request.</p><form onSubmit={submitAppointment}><label>Your name<input name="name" required placeholder="As we should call you" /></label><label>Phone number<input name="phone" type="tel" required placeholder="+91" /></label><div className="form-row"><label>Preferred date<input name="date" type="date" min={localToday()} required /></label><label>I'm looking for<select name="interest"><option>Something special</option><option>Bridal jewellery</option><option>Everyday gold</option><option>A gift</option></select></label></div><button className="button gold-button full-button" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Request an appointment'} <ArrowRight size={16} /></button></form></div></div>}
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
