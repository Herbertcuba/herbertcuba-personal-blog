import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

// Self-hosted interactive embeds live at /embeds/<slug>/ and are framed only by this site.
// The release workflow (sourceEmbed) places them in articles; see the operation's web-publishing capability.
test('every hosted embed is a single self-contained HTML page', async () => {
  const slugs = await readdir('src/static/embeds');
  assert.ok(slugs.includes('the-last-boring-slide'));
  for (const slug of slugs) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    const html = await readFile(`src/static/embeds/${slug}/index.html`, 'utf8');
    assert.match(html, /<title>[^<]+<\/title>/i, slug + ' needs a <title>');
    assert.doesNotMatch(html, /<script[^>]+src=["']https?:/i, slug + ' must not load external scripts');
  }
});

test('embeds are noindex and only frameable by this site', async () => {
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  const rule = (config.headers || []).find((item) => item.source === '/embeds/(.*)');
  assert.ok(rule, 'missing /embeds headers');
  const headers = Object.fromEntries(rule.headers.map((h) => [h.key, h.value]));
  assert.equal(headers['X-Robots-Tag'], 'noindex');
  assert.equal(headers['Content-Security-Policy'], "frame-ancestors 'self'");
});
