import '@fontsource-variable/schibsted-grotesk/wght.css';
import './globals.css';
import BackToTop from '../components/BackToTop';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = 'LiboShop: gear for work, travel and home';
const description = 'Headphones, watches, shoes, bags and home gear, priced in rand.';

export const metadata = {
  metadataBase: new URL(host ? `https://${host}` : 'http://localhost:3000'),
  title: { default: title, template: '%s | LiboShop' },
  description,
  openGraph: { title, description, siteName: 'LiboShop', locale: 'en_ZA', type: 'website' },
  twitter: { card: 'summary_large_image' },
  robots: { index: false } // Test store: remove this line when the shop opens.
};
export const viewport = { themeColor: '#12203a' };

export default function RootLayout({ children }) {
  return <html lang="en-ZA"><body>
    {children}
    <footer className="foot"><div className="wrap">
      <p>2017 Lithabo Holdings, developed by <a href="https://libotech.ai">LiboTech</a></p>
      <p><a href="/privacy">Privacy</a></p>
    </div></footer>
    <BackToTop />
  </body></html>;
}
