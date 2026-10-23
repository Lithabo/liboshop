import { NextResponse } from 'next/server';
import { products } from '../../../lib/products';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const file = path.join(process.cwd(), 'data', 'orders.json');
export async function POST(request) {
  try {
    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const address = typeof body.address === 'string' ? body.address.trim() : '';
    if (!name || name.length > 100 || !/^\S+@\S+\.\S+$/.test(email) || email.length > 254 || !address || address.length > 300 || !Array.isArray(body.items) || !body.items.length || body.items.length > 50) {
      return NextResponse.json({ error: 'Please provide valid customer details and cart items.' }, { status: 400 });
    }
    const items = [];
    for (const item of body.items) {
      const product = products.find(p => p.id === item.id);
      if (!product || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) return NextResponse.json({ error: 'Invalid cart item.' }, { status: 400 });
      items.push({ id: product.id, name: product.name, price: product.price, quantity: item.quantity });
    }
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), name, email, address, items, total, status: 'Pending - unpaid' };
    await mkdir(path.dirname(file), { recursive: true });
    let orders = [];
    try { orders = JSON.parse(await readFile(file, 'utf8')); } catch (err) { if (err.code !== 'ENOENT') throw err; }
    orders.push(order);
    await writeFile(file, JSON.stringify(orders, null, 2));
    return NextResponse.json({ orderId: order.id, total, status: order.status }, { status: 201 });
  } catch (err) { console.error('Order error:', err); return NextResponse.json({ error: 'Unable to save order.' }, { status: 500 }); }
}
