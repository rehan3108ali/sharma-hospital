import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(projectRoot, 'dist');

async function readSiteUrl() {
  if (process.env.SITE_URL || process.env.VITE_SITE_URL) {
    return process.env.SITE_URL || process.env.VITE_SITE_URL;
  }
  for (const filename of ['.env.production', '.env.local', '.env']) {
    try {
      const contents = await readFile(path.join(projectRoot, filename), 'utf8');
      const match = contents.match(/^\s*(?:SITE_URL|VITE_SITE_URL)\s*=\s*['"]?([^\r\n'"]+)['"]?\s*$/m);
      if (match) return match[1].trim();
    } catch {
      // Environment files are optional for local builds.
    }
  }
  // Use the live Vercel domain when no build-time SITE_URL override is set.
  return 'https://sharma-hospital-eight.vercel.app';
}

const rawSiteUrl = await readSiteUrl();
let siteUrl = '';
if (rawSiteUrl) {
  let parsed;
  try {
    parsed = new URL(rawSiteUrl);
  } catch {
    throw new Error('SITE_URL must be a full URL, for example https://your-domain.com');
  }
  if (parsed.protocol !== 'https:' || parsed.hostname === 'your-domain.com' || parsed.hostname === 'localhost') {
    throw new Error('Set SITE_URL to the real public HTTPS domain before generating canonical SEO URLs.');
  }
  siteUrl = parsed.origin;
}

const indexPath = path.join(dist, 'index.html');
let html = await readFile(indexPath, 'utf8');
if (siteUrl) {
  html = html.replace('<!-- SITE_CANONICAL -->', `<link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />`);
  const schemaScript = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (schemaScript) {
    const schema = JSON.parse(schemaScript[1]);
    schema.url = `${siteUrl}/`;
    schema['@id'] = `${siteUrl}/#hospital`;
    html = html.replace(schemaScript[0], `<script type="application/ld+json">\n    ${JSON.stringify(schema)}\n    </script>`);
  }
  await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`, 'utf8');
  await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`, 'utf8');
  console.log(`SEO files generated for ${siteUrl}`);
} else {
  html = html.replace('<!-- SITE_CANONICAL -->', '<!-- Set SITE_URL to generate canonical, sitemap, and og:url for production. -->');
  await writeFile(path.join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n', 'utf8');
  console.warn('SITE_URL is not set; canonical URL and sitemap were skipped.');
}
await writeFile(indexPath, html, 'utf8');
