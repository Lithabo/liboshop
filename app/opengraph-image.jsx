import { ImageResponse } from 'next/og';
export const alt = 'LiboShop: gear for work, travel and home';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#12203a', color: '#fff', padding: 80 }}>
      <div style={{ display: 'flex', fontSize: 48 }}>Libo<span style={{ color: '#ff9a57' }}>Shop</span></div>
      <div style={{ display: 'flex', fontSize: 92, lineHeight: 1.05, maxWidth: 900 }}>Good gear for work, travel and home</div>
      <div style={{ display: 'flex', height: 14, width: 220, background: '#ff9a57' }} />
    </div>, size);
}
