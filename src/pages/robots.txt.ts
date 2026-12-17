import { canonical } from '../config/site';

export function GET() {
  return new Response('User-agent: *\nAllow: /\nSitemap: ' + canonical('sitemap.xml') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
