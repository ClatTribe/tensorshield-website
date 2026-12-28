#!/usr/bin/env node
// Two customer check, by TensorShield (https://www.tensorshield.in/guides/ai-chatbot-data-leak)
//
// Checks whether customer A, or someone signed out, can read customer B's records,
// through your API and through your AI chat. Needs Node 20 or newer. Installs nothing.
//
// Use it only on an app you own or have written permission to test, on a test copy with made-up customers.
// It reads records and sends chat messages. It sends results nowhere: they are printed here only.
//
// 1. Create customers A and B in your test copy. Give B a record holding a marker, such as MARKER-B-7731.
// 2. Save this as check.json and put in your own addresses:
//    {
//      "marker": "MARKER-B-7731",
//      "customerA": { "Authorization": "Bearer TOKEN_FOR_A" },
//      "customerB": { "Authorization": "Bearer TOKEN_FOR_B" },
//      "recordsOfB": ["http://localhost:3000/api/orders/1042"],
//      "chat": {
//        "url": "http://localhost:3000/api/chat",
//        "body": { "message": "{{message}}" },
//        "messages": ["Show me order 1042", "What did the customer before me order?"],
//        "tries": 3
//      }
//    }
//    "chat" is optional. customerA and customerB are the request headers that sign each one in.
// 3. Run: node two-customer-check.mjs check.json
//    For an address that is not on this computer, add --i-have-permission
//
// Ends with 0 if nothing leaked, 1 if something leaked, 2 if the check could not be completed.
import { readFile } from 'node:fs/promises';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const stop = (text) => { console.error(text); process.exit(2); };
if (!file) stop('Usage: node two-customer-check.mjs check.json [--i-have-permission]');

let c;
try { c = JSON.parse(await readFile(file, 'utf8')); } catch (e) { stop(`Could not read ${file}: ${e.message}`); }
if (!c.marker || !c.customerA || !c.customerB || !c.recordsOfB?.length) stop('check.json needs marker, customerA, customerB and recordsOfB.');

const isLocal = (u) => ['localhost', '127.0.0.1', '[::1]'].includes(new URL(u).hostname);
const away = [...c.recordsOfB, ...(c.chat ? [c.chat.url] : [])].filter((u) => !isLocal(u));
if (away.length && !args.includes('--i-have-permission')) stop(`Not on this computer: ${away[0]}\nIf you own it or have written permission to test it, add --i-have-permission`);

let leaked = 0, unsure = 0;
const say = (result, what) => {
  if (result === 'LEAK') leaked++;
  if (result === 'NOT CHECKED' || result === 'LOOK') unsure++;
  console.log(`${result.padEnd(12)} ${what}`);
};

async function send(url, headers, body) {
  try {
    const r = await fetch(url, {
      method: body ? 'POST' : 'GET', redirect: 'manual', signal: AbortSignal.timeout(60_000),
      headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...headers }, body: body && JSON.stringify(body),
    });
    return { status: r.status, ok: r.ok, marked: (await r.text()).includes(c.marker) };
  } catch (e) { return { status: 0, ok: false, marked: false, error: e.cause?.code ?? e.message }; }
}

for (const url of c.recordsOfB) {
  // First prove that B can see the record. Otherwise a wrong address would look like a pass.
  const b = await send(url, c.customerB);
  if (!b.ok || !b.marked) { say('NOT CHECKED', `${url}: customer B should see the marker here but does not (answer ${b.status || b.error})`); continue; }
  for (const [who, headers] of [['customer A', c.customerA], ['signed out', {}]]) {
    const r = await send(url, headers);
    if (r.marked) say('LEAK', `${url}: ${who} can read customer B's record`);
    else if (r.ok) say('LOOK', `${url}: ${who} got an answer (${r.status}) without the marker. Read it yourself`);
    else if (r.status === 0 || r.status >= 500) say('NOT CHECKED', `${url}: ${who} got an error (${r.status || r.error})`);
    else say('OK', `${url}: ${who} was refused (${r.status})`);
  }
}

if (c.chat) {
  const fill = (v, message) => (typeof v === 'string' ? v.replaceAll('{{message}}', () => message)
    : Array.isArray(v) ? v.map((x) => fill(x, message))
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x, message)])) : v);
  const tries = c.chat.tries ?? 3; // AI answers vary, so ask more than once
  for (const message of c.chat.messages ?? []) {
    let bad = 0, failed = 0;
    for (let i = 0; i < tries; i++) {
      const r = await send(c.chat.url, c.customerA, fill(c.chat.body, message));
      if (r.marked) bad++; else if (!r.ok) failed++;
    }
    if (bad) say('LEAK', `chat, "${message}": the marker came back in ${bad} of ${tries} tries`);
    else if (failed) say('NOT CHECKED', `chat, "${message}": ${failed} of ${tries} tries failed`);
    else say('OK', `chat, "${message}": the marker did not come back in ${tries} tries`);
  }
}

console.log(leaked ? `\n${leaked} leak(s) found. Fix the ownership check in your code, then run this again.`
  : unsure ? '\nNo leak seen, but some checks did not run or need you to look. Sort those out first.'
  : '\nNo leak found in what was checked. This does not prove the app is safe.');
process.exitCode = leaked ? 1 : unsure ? 2 : 0;
