"use client";
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { products, heroPhoto, money, MAX_QTY } from '../lib/products';

const KEY = 'liboshop-cart';
const categories = ['All', ...new Set(products.map(p => p.category))];
const clean = saved => (Array.isArray(saved) ? saved : []).filter((i, n, all) =>
  products.some(p => p.id === i?.id) && Number.isInteger(i.quantity) && i.quantity > 0 && i.quantity <= MAX_QTY && all.findIndex(x => x?.id === i.id) === n);

export default function Shop() {
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [category, setCategory] = useState('All');
  const [step, setStep] = useState('cart'); // cart, details, done
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [added, setAdded] = useState(null);
  const drawer = useRef(null);

  useEffect(() => {
    try { setCart(clean(JSON.parse(localStorage.getItem(KEY)))); } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} }, [cart, loaded]);
  useEffect(() => { if (!added) return; const t = setTimeout(() => setAdded(null), 1600); return () => clearTimeout(t); }, [added]);

  const change = (id, by) => setCart(prev => {
    const found = prev.find(i => i.id === id);
    if (!found) return by > 0 ? [...prev, { id, quantity: 1 }] : prev;
    return prev.map(i => i.id === id ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + by) } : i).filter(i => i.quantity > 0);
  });
  const add = p => { change(p.id, 1); setAdded({ id: p.id }); };
  const open = () => { if (step === 'done') setStep('cart'); setError(''); drawer.current.showModal(); };
  const close = () => drawer.current.close();

  const lines = cart.map(i => ({ ...i, product: products.find(p => p.id === i.id) }));
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  const total = lines.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shown = category === 'All' ? products : products.filter(p => p.category === category);
  const field = key => ({ value: form[key], onChange: e => setForm({ ...form, [key]: e.target.value }) });

  async function placeOrder(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, items: cart }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setReceipt(data); setCart([]); setForm({ name: '', email: '', address: '' }); setStep('done');
    } catch (err) { setError(err instanceof TypeError || !err.message ? 'No connection. Check your internet and try again.' : err.message); }
    finally { setBusy(false); }
  }

  return <>
    <p className="test">Test store. No payments are taken and nothing is delivered.</p>
    <header className="bar sticky"><div className="wrap">
      <a className="logo" href="/">Libo<span>Shop</span></a>
      <button type="button" className="cartbtn" onClick={open} aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}>Cart <b key={count}>{count}</b></button>
    </div></header>

    <main>
      <section className="hero">
        <Image src={heroPhoto} alt="Headphones, a watch, a running shoe, a backpack, a coffee maker and a desk lamp lined up on a dark shelf" fill priority sizes="(max-width: 700px) 230vw, 100vw" />
        <div className="wrap"><h1>Good gear for work, travel and home</h1><a className="btn" href="#products">Shop all {products.length} products</a></div>
      </section>

      <section id="products" className="wrap products">
        <div className="head"><h2>Products</h2>
          <div className="filters" role="group" aria-label="Filter by category">{categories.map(c =>
            <button type="button" key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>)}</div>
        </div>
        <ul className="grid">{shown.map(p => <li key={p.id}>
          <div className="photo"><Image src={p.photo} alt={p.name} fill sizes="(max-width: 700px) 50vw, 400px" /></div>
          <h3>{p.name}</h3>
          <p className="price">{money(p.price)}</p>
          <button type="button" className={'add' + (added?.id === p.id ? ' ok' : '')} onClick={() => add(p)}>{added?.id === p.id ? 'Added' : 'Add to cart'}<span className="sr"> {p.name}</span></button>
        </li>)}</ul>
        <p className="sr" role="status">{added ? `Added to cart. ${count} items in cart.` : ''}</p>
      </section>
    </main>

    <dialog ref={drawer} className="drawer" aria-labelledby="cart-title" onClick={e => { if (e.target === drawer.current) close(); }}>
      <div className="inner">
        <div className="dhead"><h2 id="cart-title">{step === 'details' ? 'Your details' : step === 'done' ? 'Order placed' : 'Your cart'}</h2>
          <button type="button" className="x" onClick={close} aria-label="Close cart"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.2" /></svg></button></div>

        {step === 'done' && receipt && <div className="done"><p>Reference <b>{receipt.orderId}</b>, total {money(receipt.total)}.</p><p>This was a test order, so no payment was taken and nothing will be delivered.</p><button type="button" className="btn" onClick={close}>Keep shopping</button></div>}

        {step !== 'done' && !lines.length && <div className="done"><p>Nothing in here yet. Add a product and it will show up here.</p><button type="button" className="btn" onClick={close}>Browse products</button></div>}

        {step === 'cart' && !!lines.length && <>
          <ul className="lines">{lines.map(i => <li key={i.id}>
            <div className="thumb"><Image src={i.product.photo} alt="" fill sizes="84px" /></div>
            <div><h3>{i.product.name}</h3><p>{money(i.product.price * i.quantity)}</p>
              <div className="qty"><button type="button" onClick={() => change(i.id, -1)} aria-label={i.quantity === 1 ? `Remove ${i.product.name}` : `One fewer ${i.product.name}`}>−</button><span aria-live="polite">{i.quantity}</span><button type="button" disabled={i.quantity >= MAX_QTY} onClick={() => change(i.id, 1)} aria-label={`One more ${i.product.name}`}>+</button>
                <button type="button" className="rm" onClick={() => setCart(c => c.filter(x => x.id !== i.id))}>Remove<span className="sr"> {i.product.name}</span></button></div></div>
          </li>)}</ul>
          <div className="sum"><p><span>Total</span><b>{money(total)}</b></p><button type="button" className="btn" onClick={() => setStep('details')}>Check out</button></div></>}

        {step === 'details' && !!lines.length && <form onSubmit={placeOrder}>
          <label>Full name<input required maxLength={100} autoComplete="name" {...field('name')} /></label>
          <label>Email address<input required type="email" maxLength={254} autoComplete="email" {...field('email')} /></label>
          <label>Delivery address<textarea required rows={3} maxLength={300} autoComplete="street-address" {...field('address')} /></label>
          <p className="note">This is a test, so please use made-up details. See <a href="/privacy">Privacy</a>.</p>
          {error && <p className="err" role="alert">{error}</p>}
          <div className="sum"><p><span>Total</span><b>{money(total)}</b></p><button className="btn" disabled={busy}>{busy ? 'Placing order' : 'Place test order'}</button><button type="button" className="back" onClick={() => { setError(''); setStep('cart'); }}>Back to cart</button></div>
        </form>}
      </div>
    </dialog>
  </>;
}
