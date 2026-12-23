import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const output = resolve('build/client');
const read = (path) => readFileSync(resolve(output, path), 'utf8');
const origin = 'https://www.dreamzinvites.asia';
const slugs = [
  'burgundy-romance',
  'timeless-ivory',
  'sage-garden',
  'midnight-elegance',
  'pearl-reverie',
  'azure-heritage',
];
const sitemap = read('sitemap.xml');
const robots = read('robots.txt');
const home = read('index.html');
const fallback = read('__spa-fallback.html');
const routeSource = readFileSync('src/pages/InvitationPage.tsx', 'utf8');
const routesSource = readFileSync('src/routes.ts', 'utf8');
const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const proxySource = readFileSync('server/rsvpProxy.js', 'utf8');
const emitted = readdirSync(resolve(output, 'assets'));
const designJs = emitted.filter((file) => /^DesignModule-.*\.js$/.test(file));
const designCss = emitted.filter((file) => /^DesignModule-.*\.css$/.test(file));

assert(sitemap.includes('<urlset'));
assert(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
assert(!/localhost|127\.0\.0\.1/i.test(read('index.html')), 'Production HTML must not contain local development URLs.');
assert(!JSON.stringify(pkg).toLowerCase().includes('supabase'), 'Supabase must not be an active dependency.');
assert(!emitted.some((file) => /supabase/i.test(file)), 'Supabase must not be emitted into client assets.');
assert(routesSource.includes("route('designs/:slug/:app', 'pages/InvitationPage.tsx')"));
assert(routeSource.includes("name: 'robots', content: 'noindex, follow'"));
assert(config.rewrites.some(({ source, destination }) =>
  source === '/designs/:slug/:app' && destination === '/__spa-fallback.html'));
assert(config.headers.some(({ source, headers }) =>
  source === '/designs/:slug/:app' && headers.some(({ key, value }) =>
    key === 'X-Robots-Tag' && value === 'noindex, follow')));
assert(config.headers.some(({ source, headers }) =>
  source === '/(.*)' && headers.some(({ key, value }) =>
    key === 'Strict-Transport-Security' && value.startsWith('max-age='))));
assert(config.headers.some(({ source, headers }) =>
  source === '/design-assets/:path*' && headers.some(({ key, value }) =>
    key === 'Cache-Control' && value.includes('stale-while-revalidate'))));
assert(proxySource.includes('Cache-Control", "no-store, max-age=0"'), 'RSVP responses must not be cached.');
assert(existsSync(resolve(output, '__spa-fallback.html')));
assert(existsSync(resolve(output, 'shared/invitations/music-6050121ce9df9e7d0b182cb2.mp3')));
assert.equal(designJs.length, slugs.length, 'Each invitation should have its own lazy JavaScript chunk.');
assert.equal(designCss.length, slugs.length, 'Each invitation should have its own scoped CSS chunk.');
assert(!home.includes('DesignModule'), 'The homepage must not eagerly load invitation modules.');
const clientJavaScript = emitted.filter((file) => file.endsWith('.js'))
  .map((file) => readFileSync(resolve(output, 'assets', file), 'utf8')).join('\n');
assert(!/@supabase|supabase\.co/i.test(clientJavaScript), 'No active Supabase code or endpoints may ship to browsers.');

const designStyles = designCss.map((file) => readFileSync(resolve(output, 'assets', file), 'utf8')).join('\n');

for (const slug of slugs) {
  const showcase = '/designs/' + slug;
  const showcaseHtml = read('.' + showcase + '/index.html');
  assert(showcaseHtml.includes('href="' + showcase + '/' + slug + '-app"'), slug + ' demo link');
  assert(showcaseHtml.includes('rel="canonical" href="' + origin + showcase + '"'), slug + ' canonical');
  assert(!showcaseHtml.includes('content="noindex'), slug + ' showcase indexability');
  assert(sitemap.includes('<loc>' + origin + showcase + '</loc>'));
  assert(!sitemap.includes(showcase + '/' + slug + '-app'));
  assert(routeSource.includes(`'${slug}': lazy(() => import('../designs/${slug}/DesignModule'))`), slug + ' lazy module');
  assert(existsSync(resolve('src/designs', slug, 'DesignModule.tsx')));
  assert(designStyles.includes(`.dreamz-design--${slug}`), slug + ' CSS scope');
  assert(!existsSync(resolve('src/designs', slug, 'main.jsx')), slug + ' obsolete standalone entry point');
  assert(!existsSync(resolve('src/designs', slug, 'index.html')), slug + ' obsolete standalone HTML');
  assert(!home.includes('/designs/' + slug + '/' + slug + '-app/assets/'));
  console.log('Verified ' + slug + ' centralized routing, lazy module, and showcase SEO.');
}

for (const path of [
  'design-assets/sage-garden/images/logo.webp',
  'design-assets/sage-garden/images/landing/emerald-gold-button.webp',
  'design-assets/sage-garden/fonts/abruptly-regular.ttf',
  'design-assets/sage-garden/music/pulso.mp3',
]) {
  assert(existsSync(resolve(output, path)), 'Missing shared-root design asset: ' + path);
}

console.log('Verified unified fallback, sitemap, shared assets, and robots policy.');

