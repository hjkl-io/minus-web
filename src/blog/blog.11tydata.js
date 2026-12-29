const SITE = { '@type': 'Organization', name: 'Minus', url: 'https://minus.email/' };

// The first paragraph of the post, as plain text, cut at a word to fit a search result.
const opening = markdown => {
  const text = markdown.trim().split(/\n\s*\n/).find(p => /^[^#>`|!\-*]/.test(p)) || '';
  const plain = text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ');
  return plain.length <= 155 ? plain : plain.slice(0, 155).replace(/\s+\S*$/, '') + '…';
};

export default {
  layout: 'post.njk',
  permalink: data => `blog/${data.page.fileSlug}.html`,
  root: '../',
  kind: 'article',
  eleventyComputed: {
    description: data => data.description || opening(data.page.rawInput || ''),
    structured: data => ({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: data.title,
      datePublished: data.page.date?.toISOString().slice(0, 10),
      url: `https://minus.email/blog/${data.page.fileSlug}`,
      about: { '@type': 'SoftwareApplication', name: 'Minus' },
      author: SITE,
      publisher: SITE,
    }),
  },
};
