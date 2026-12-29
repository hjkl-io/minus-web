import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export default function (config) {
  config.addPassthroughCopy({ 'src/static': '/' });
  config.addPassthroughCopy('src/blog/**/*.{png,jpg,jpeg,gif,webp,svg,mp4}');
  config.addWatchTarget('src/static');

  // Pages marked "draft: true" show up in "npm run dev" and are left out of "npm run build".
  // PREVIEW=1 npm run build keeps them, to show a finished page before it goes live.
  config.addPreprocessor('drafts', 'md,njk', data => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === 'build' && !process.env.PREVIEW) return false;
  });

  // Newest first. The blog page, the menu link and the feed exist only once there is a post.
  config.addCollection('posts', api => {
    const posts = api.getFilteredByGlob('src/blog/*.md').reverse();
    for (const p of posts) if (!p.data.title) throw new Error(`${p.inputPath}: add a title`);
    return posts;
  });
  config.addFilter('day', d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }));
  config.addFilter('isoDay', d => d.toISOString().slice(0, 10));

  // Browsers may keep an old copy of a file for a while. A new address for each change stops a new page from using old styles or scripts.
  config.addFilter('fresh', file => `${file}?v=${createHash('sha256').update(readFileSync(`src/static/${file}`)).digest('hex').slice(0, 8)}`);

  // Pages whose address ends in a slash get a redirect to the real one (slash.njk).
  config.addCollection('slashless', api => api.getAll().filter(p => p.url?.endsWith('.html') && !['/404.html', '/index.html'].includes(p.url)));
  config.addFilter('clean', url => url.replace(/\.html$/, ''));

  // GitHub Pages serves privacy.html at /privacy, so links leave out the .html.
  config.addFilter('publicUrl', url => 'https://minus.email' + url.replace(/\.html$/, ''));
  config.addFilter('json', data => JSON.stringify(data).replace(/</g, '\\u003c'));

  return { dir: { input: 'src', output: '_site' }, markdownTemplateEngine: false };
}
