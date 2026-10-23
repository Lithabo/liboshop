"use client";
import { useEffect, useState } from 'react';
const money = n => new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(n);
export default function Home() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(setProducts).catch(() => setMessage('Unable to load products.'));
    try { const saved = JSON.parse(localStorage.getItem('liboshop-cart') || '[]'); if (Array.isArray(saved)) setCart(saved); } catch {}
  }, []);
  useEffect(() => { localStorage.setItem('liboshop-cart', JSON.stringify(cart)); }, [cart]);
  const add = id => setCart(prev => {
    const found = prev.find(i => i.id === id);
    return found ? prev.map(i => i.id === id ? { ...i, quantity: Math.min(20, i.quantity + 1) } : i) : [...prev, { id, quantity: 1 }];
  });
  const remove = id => setCart(prev => prev.filter(i => i.id !== id));
  const entries = cart.map(i => ({ ...i, product: products.find(p => p.id === i.id) })).filter(i => i.product);
  const total = entries.reduce((s, i) => s + i.product.price * i.quantity, 0);
  async function placeOrder(e) {
    e.preventDefault(); setBusy(true); setMessage('');
    try {
      const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, items: cart }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Checkout failed');
      setMessage(`Order received! Reference: ${data.orderId}. This is a demo order; no payment has been taken.`);
      setCart([]); setCheckout(false); setForm({ name: '', email: '', address: '' });
    } catch (err) { setMessage(err.message); } finally { setBusy(false); }
  }
  return <><header><div className="wrap nav"><a className="logo" href="/">Libo<span>Shop</span></a><span>Everyday essentials, delivered with style.</span><button className="cartlink" onClick={() => document.getElementById('basket').scrollIntoView({ behavior: 'smooth' })}>🛒 Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</button></div></header>
    <main className="wrap"><section className="hero"><div><p className="eyebrow">WELCOME TO LIBOSHOP</p><h1>Find something <em>you'll love.</em></h1><p>Discover everyday favourites at prices that make sense. Browse our starter collection below.</p><a className="cta" href="#products">Shop products →</a></div><div className="heroart">🛍️</div></section>
    <section id="products"><div className="sectionhead"><div><p className="eyebrow">OUR COLLECTION</p><h2>Featured products</h2></div><span>{products.length} products</span></div><div className="grid">{products.map(p => <article className="product" key={p.id}><div className="photo">{p.emoji}</div><div className="details"><small>{p.category}</small><h3>{p.name}</h3><div className="buy"><strong>{money(p.price)}</strong><button onClick={() => add(p.id)}>Add to cart +</button></div></div></article>)}</div></section>
    <section className="basket" id="basket"><div><p className="eyebrow">YOUR ORDER</p><h2>Shopping cart</h2>{!entries.length ? <p>Your cart is empty. Add something you like!</p> : <><ul>{entries.map(i => <li key={i.id}><span>{i.product.emoji} {i.product.name} × {i.quantity}</span><span>{money(i.product.price * i.quantity)} <button className="remove" onClick={() => remove(i.id)}>Remove</button></span></li>)}</ul><h3>Total: {money(total)}</h3><button className="primary" onClick={() => setCheckout(!checkout)}>{checkout ? 'Hide checkout' : 'Proceed to checkout'}</button></>}</div>
    {checkout && !!entries.length && <form onSubmit={placeOrder}><h3>Checkout details</h3><label>Full name<input required maxLength={100} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}/></label><label>Email address<input required type="email" maxLength={254} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}/></label><label>Delivery address<textarea required maxLength={300} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })}/></label><button className="primary" disabled={busy}>{busy ? 'Submitting...' : 'Place demo order'}</button><small>No payment will be collected.</small></form>}</section>{message && <p className="notice" role="status">{message}</p>}</main><footer>© {new Date().getFullYear()} LiboShop · Demo store — payments not enabled</footer></>;
}
