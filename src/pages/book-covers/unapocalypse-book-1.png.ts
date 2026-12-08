import type { APIRoute } from 'astro';
import { createHash } from 'node:crypto';
import part1 from '../../assets/book-cover-data/unapocalypse-book-1.1.b64?raw';
import part2 from '../../assets/book-cover-data/unapocalypse-book-1.2.b64?raw';
import part3 from '../../assets/book-cover-data/unapocalypse-book-1.3.b64?raw';

export const prerender = true;
// The original PNG is split only for repository upload size limits.
export const GET: APIRoute = () => {
  const bytes = Buffer.from(part1.trim() + part2.trim() + part3.trim(), 'base64');
  const sha = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
  if (sha !== '0ced8261212f65a37a4af9e787954c5f1e9de604') throw new Error('Book cover integrity check failed');
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/png' } });
};
