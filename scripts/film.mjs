// Makes the website copy of a finished film: a small video, a cover picture and captions.
// Run: node scripts/film.mjs <film.mp4> <captions.srt> <cover second>
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
const [film, srt, at = '19'] = process.argv.slice(2);
if (!film || !srt) throw new Error('Usage: node scripts/film.mjs <film.mp4> <captions.srt> <cover second>');
const dir = new URL('../public/film/', import.meta.url).pathname;
mkdirSync(dir, { recursive: true });
const ff = (args, opts) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { maxBuffer: 1 << 28, ...opts });
ff(['-i', film, '-vf', 'scale=720:-2', '-c:v', 'libx264', '-crf', '27', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', `${dir}he-asked-nicely.mp4`]);
await sharp(ff(['-ss', at, '-i', film, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'])).resize(720).webp({ quality: 72 }).toFile(`${dir}he-asked-nicely.webp`);
writeFileSync(`${dir}he-asked-nicely.vtt`, 'WEBVTT\n\n' + readFileSync(srt, 'utf8').replace(/\r/g, '').replace(/(\d\d:\d\d:\d\d),(\d{3})/g, '$1.$2'));
console.log('public/film updated');
