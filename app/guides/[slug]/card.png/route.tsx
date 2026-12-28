// Share image for each guide (1200x630), made at build time.
import { ImageResponse } from 'next/og';
import { guide, guides } from '@/lib/guides';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const g = guide((await params).slug);
  if (!g) return new Response('Not found', { status: 404 });
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: 'linear-gradient(135deg, #1b2410 0%, #050608 45%, #0a1720 100%)', color: '#f3f5f8' }}>
        <div style={{ display: 'flex', fontSize: 34 }}>TensorShield</div>
        <div style={{ display: 'flex', fontSize: 72, lineHeight: 1.1, letterSpacing: -2 }}>{g.h1}</div>
        <div style={{ display: 'flex', fontSize: 28, color: '#c3ff4f' }}>AI app security guide</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
