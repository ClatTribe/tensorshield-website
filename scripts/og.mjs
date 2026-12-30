// Renders the 1200x630 pictures shown when a link is shared: public/social.png (the tagline) and public/social-hackers.png. Run: npm run og
import sharp from 'sharp';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3ff4f"/><stop offset="1" stop-color="#46e3ff"/></linearGradient><linearGradient id="t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3ff4f"/><stop offset=".45" stop-color="#7cf7a6"/><stop offset="1" stop-color="#46e3ff"/></linearGradient><radialGradient id="a" cx="0.04" cy="0.04" r="0.5"><stop offset="0" stop-color="#c3ff4f" stop-opacity=".17"/><stop offset="1" stop-color="#c3ff4f" stop-opacity="0"/></radialGradient><radialGradient id="b" cx="0.9" cy="0.2" r="0.55"><stop offset="0" stop-color="#46e3ff" stop-opacity=".2"/><stop offset="1" stop-color="#46e3ff" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="630" fill="#050608"/><rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/>
  <g transform="translate(66 64)">
    <path d="M24 3.5 6.75 10.5v12.3c0 10.8 7.5 17.7 17.25 21.45 9.75-3.75 17.25-10.65 17.25-21.45V10.5z" fill="none" stroke="url(#g)" stroke-width="3.3" stroke-linejoin="round"/>
    <path d="M15.75 17.25h16.5M24 17.25v16.5" stroke="url(#g)" stroke-width="3.9" stroke-linecap="round"/>
  </g>
  <g font-family="Helvetica Neue, Arial, sans-serif" fill="#fff">
    <text x="124" y="98" font-size="34" font-weight="700" letter-spacing="-1">TensorShield</text>
    <text x="66" y="300" font-size="148" font-weight="700" letter-spacing="-7">Get hacked</text>
    <text x="66" y="444" font-size="148" font-weight="700" letter-spacing="-4" fill="url(#t)">by us, first.</text>
    <text x="74" y="560" font-size="32" fill="#c3c8d0">Security testing for apps and APIs</text>
  </g>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(new URL('../public/social.png', import.meta.url).pathname);
console.log('public/social.png written');

const T = 'font-family="Helvetica Neue, Arial, sans-serif" fill="#fff"';
const words = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3ff4f"/><stop offset="1" stop-color="#46e3ff"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset=".71" stop-color="#000"/><stop offset=".84" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#s)"/>
  <g transform="translate(66 64)"><path d="M24 3.5 6.75 10.5v12.3c0 10.8 7.5 17.7 17.25 21.45 9.75-3.75 17.25-10.65 17.25-21.45V10.5z" fill="none" stroke="url(#g)" stroke-width="3.3" stroke-linejoin="round"/><path d="M15.75 17.25h16.5M24 17.25v16.5" stroke="url(#g)" stroke-width="3.9" stroke-linecap="round"/></g>
  <text x="124" y="98" font-size="34" font-weight="700" letter-spacing="-1" ${T}>TensorShield</text>
  <g font-size="80" font-weight="700" letter-spacing="-4" ${T}><text x="70" y="272">They say AI is the</text><text x="70" y="360">better hacker.</text><text x="70" y="448">Prove them wrong.</text></g>
  <text x="74" y="560" font-size="29" font-family="Helvetica Neue, Arial, sans-serif" fill="#c3c8d0">For ethical hackers and pentesters</text>
</svg>`;
const pub = (f) => new URL(`../public/${f}`, import.meta.url).pathname;
const man = await sharp(pub('scenes/window.webp')).resize({ height: 630 }).toBuffer();
const { width } = await sharp(man).metadata();
const cut = await sharp(man).extract({ left: Math.max(0, width - 1200), top: 0, width: Math.min(1200, width), height: 630 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#000' } }).composite([{ input: cut, left: 1200 - Math.min(1200, width), top: 0 }, { input: Buffer.from(words) }]).png().toFile(pub('social-hackers.png'));
console.log('public/social-hackers.png written');
