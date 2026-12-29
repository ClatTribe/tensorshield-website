// Post-build: flatten the <main> of the home page and guides into Markdown-ish text at public/llms-full.txt,
// so AI assistants can read the whole site in one request without parsing HTML.
// Commit the generated file: it is regenerated on every build.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const DIST = new URL('../.next/server/app/', import.meta.url).pathname;
const OUT = new URL('../public/llms-full.txt', import.meta.url).pathname;
const SITE = (process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://tensorshield.vercel.app')).replace(/\/$/, '');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const decode = (s) =>
  s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));

// Remove blocks marked with data-llms-skip (balanced matching on the block's own tag).
function stripSkipped(html) {
  let i;
  while ((i = html.search(/<\w+[^>]*data-llms-skip/)) !== -1) {
    const tag = html.slice(i).match(/^<(\w+)/)[1];
    const re = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
    re.lastIndex = i;
    let depth = 0, m, end = html.length;
    while ((m = re.exec(html))) {
      depth += m[0][1] === '/' ? -1 : 1;
      if (depth === 0) { end = m.index + m[0].length; break; }
    }
    html = html.slice(0, i) + html.slice(end);
  }
  return html;
}

function toText(html) {
  const main = stripSkipped((html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [, ''])[1]);
  return decode(
    main
      .replace(/<(script|style|svg|form)[\s\S]*?<\/\1>/g, '')
      .replace(/<h1[^>]*>/g, '\n# ').replace(/<h2[^>]*>/g, '\n\n## ').replace(/<h3[^>]*>/g, '\n\n### ')
      .replace(/(<\/(?:a|b|button|span|dt|dd)>)(?=<(?:a|button|span|div)\b)/g, '$1 ')
      .replace(/<(li|dt)\b[^>]*>/g, '\n- ').replace(/<dd[^>]*>/g, ' ').replace(/<(p|tr|summary|div)[^>]*>/g, '\n').replace(/<\/t[dh]>/g, ' | ')
      .replace(/<br[^>]*>/g, '\n').replace(/<[^>]+>/g, '')
  )
    .split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n')
    .replace(/\n(#+ )/g, '\n\n$1');
}

const key = (f) => relative(DIST, f).replace(/\.html$/, '');
const files = (await walk(DIST)).filter((f) => !/^(_not-found|_global-error|404|500|legal\/)/.test(key(f)))
  .sort((a, b) => (key(b) === 'index') - (key(a) === 'index') || key(a).localeCompare(key(b)));

let out = `# TensorShield: full site content\n\nSource: ${SITE}\nGenerated: ${new Date().toISOString().slice(0, 10)}\n`;
for (const f of files) {
  const html = await readFile(f, 'utf8');
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1]);
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [, ''])[1]);
  const path = key(f) === 'index' ? '/' : '/' + key(f);
  out += `\n\n---\n\nURL: ${SITE}${path}\nTitle: ${title}\nSummary: ${desc}\n${toText(html)}\n`;
}
await writeFile(OUT, out);
console.log(`llms-full.txt: ${files.length} pages, ${Math.round(out.length / 1024)} KB`);
