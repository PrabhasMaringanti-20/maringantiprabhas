import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = `${site.name}, ${site.role.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  // Satori cannot parse woff2, so the card uses a TTF copy of Satoshi. It is
  // only read at build time and never sent to the browser.
  const satoshi = await readFile(join(process.cwd(), 'src/app/og-fonts/Satoshi-Medium.ttf'));

  const clash = await readFile(join(process.cwd(), 'src/app/og-fonts/ClashDisplay-Bold.ttf'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#2F5BFF',
          color: '#FFFFFF',
          fontFamily: 'Satoshi',
        }}
      >
        <div style={{ fontFamily: 'Clash', fontSize: 118, lineHeight: 1, letterSpacing: -3, maxWidth: 900 }}>
          {site.headline}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 32 }}>
          <span>{site.name}</span>
          <span>{site.role}</span>
        </div>
      </div>
    ),
    { ...size, fonts: [
        { name: 'Satoshi', data: satoshi, style: 'normal', weight: 500 },
        { name: 'Clash', data: clash, style: 'normal', weight: 700 },
      ] },
  );
}
