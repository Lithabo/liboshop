# LiboShop — Beginner Full-Stack Demo Store

A working beginner Next.js storefront with products API, cart, checkout form, and local JSON order storage. **Demo only: no payments are processed.**

## Start on your computer

1. Install Node.js LTS (version 20.9 or newer) and Git.
2. In the project folder, run `npm install`.
3. Run `npm run dev`.
4. Visit http://localhost:3000.
5. Add items to your cart and submit a demo order.
6. Orders are saved locally in `data/orders.json` (excluded from Git).

## Push to GitHub

Create a GitHub repo, then in this folder run:

```bash
git init
git add .
git commit -m "Initial LiboShop storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/liboshop.git
git push -u origin main
```

If you initialized your GitHub repo with a README, clone it first and copy these project files into that clone before committing; don't run `git init` again.

## Important before going live

The local JSON file is for learning only: it is not suitable for serverless hosting or concurrent orders. Replace it with hosted PostgreSQL or another durable database. Add real inventory management, authentication, payment gateway integration, server-side payment verification, order confirmation emails, anti-spam/rate limiting, and a privacy policy. Never store card details yourself. Do not deploy the demo checkout publicly to accept real customer orders.
