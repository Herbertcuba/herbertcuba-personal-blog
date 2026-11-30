import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

// LinkedIn posts that predate a slug change still link to the old URL; keep them alive.
test('legacy SaaS article URL permanently redirects to the published post', async () => {
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  const legacy = '/posts/why-saas-business-model-is-changing';
  const target = '/posts/blog_article_ai_saas_explained_youtube/';
  for (const source of [legacy, legacy + '/']) {
    const rule = (config.redirects || []).find((item) => item.source === source);
    assert.ok(rule, 'missing redirect for ' + source);
    assert.equal(rule.destination, target);
    assert.equal(rule.permanent, true);
  }
  await access('src/posts/blog_article_ai_saas_explained_youtube.md');
});
