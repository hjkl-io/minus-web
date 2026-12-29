export default function (config) {
  config.addPassthroughCopy({ 'src/static': '/' });
  config.addWatchTarget('src/static');

  // Pages marked "draft: true" show up in "npm run dev" and are left out of "npm run build".
  config.addPreprocessor('drafts', 'md,njk', data => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === 'build') return false;
  });

  // GitHub Pages serves privacy.html at /privacy, so links leave out the .html.
  config.addFilter('publicUrl', url => 'https://minus.email' + url.replace(/\.html$/, ''));
  config.addFilter('json', data => JSON.stringify(data).replace(/</g, '\\u003c'));

  return { dir: { input: 'src', output: '_site' }, markdownTemplateEngine: false };
}
