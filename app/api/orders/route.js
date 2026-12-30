import { NextResponse } from 'next/server';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { products, MAX_QTY } from '../../../lib/products';

const file = path.join(process.cwd(), 'data', 'orders.json');
// Hosted servers have no permanent disk, so orders are only kept when running on your own computer.
const canStore = !process.env.VERCEL;
const bad = error => NextResponse.json({ error }, { status: 400 });
const text = v => (typeof v === 'string' ? v.trim() : '');

let queue = Promise.resolve();
function save(order) {
  const job = queue.then(async () => {
    await mkdir(path.dirname(file), { recursive: true });
    let orders = [];
    try { orders = JSON.parse(await readFile(file, 'utf8')); } catch (err) { if (err.code !== 'ENOENT') throw err; }
    orders.push(order);
    await writeFile(file, JSON.stringify(orders, null, 2));
  });
  queue = job.catch(() => {});
  return job;
}

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return bad('The order could not be read. Refresh the page and try again.'); }
  const name = text(body?.name), email = text(body?.email), address = text(body?.address);
  if (!name || name.length > 100) return bad('Enter your full name.');
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 254) return bad('Enter a valid email address.');
  if (!address || address.length > 300) return bad('Enter your delivery address.');
  if (!Array.isArray(body.items) || !body.items.length || body.items.length > products.length) return bad('Your cart is empty. Add a product first.');

  const items = [];
  for (const item of body.items) {
    const product = products.find(p => p.id === item?.id);
    if (!product || items.some(i => i.id === product.id) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > MAX_QTY) return bad('Something in your cart is no longer available. Remove it and try again.');
    items.push({ id: product.id, name: product.name, price: product.price, quantity: item.quantity });
  }
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const order = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), name, email, address, items, total, status: 'Test order - unpaid' };
  try {
    if (canStore) await save(order);
  } catch (err) {
    console.error('Order error:', err);
    return NextResponse.json({ error: 'The order could not be saved. Try again in a moment.' }, { status: 500 });
  }
  return NextResponse.json({ orderId: order.id.slice(0, 8).toUpperCase(), total, status: order.status }, { status: 201 });
}
