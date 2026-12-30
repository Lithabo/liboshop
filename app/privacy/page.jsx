import Link from 'next/link';
export const metadata = { title: 'Privacy' };
export default function Privacy() {
  return <><header className="bar"><div className="wrap"><Link className="logo" href="/">Libo<span>Shop</span></Link></div></header>
    <main className="wrap prose">
      <h1>Privacy</h1>
      <p>This page explains what LiboShop does with your personal information under South Africa’s Protection of Personal Information Act (POPIA).</p>
      <h2>This is a test store</h2>
      <p>LiboShop is not trading yet. No payment is taken and nothing is delivered. Please do not enter anyone’s real details in the test checkout.</p>
      <h2>What we ask for</h2>
      <p>The checkout asks for a name, an email address and a delivery address. On this website they are checked and then discarded. They are not saved, shared or sold.</p>
      <h2>What stays on your device</h2>
      <p>The items in your cart are kept in your own browser so they are still there when you come back. Clearing your browser data removes them. We do not use advertising or tracking cookies.</p>
      <h2>Who is responsible</h2>
      <p>LiboShop is run by Lithabo Holdings. You may ask what information we hold about you, ask us to correct or delete it, or object to its use, by writing to <a href="mailto:info@lithaboholdings.com">info@lithaboholdings.com</a>.</p>
      <p>You may also complain to the <a href="https://inforegulator.org.za">Information Regulator</a>.</p>
    </main></>;
}
