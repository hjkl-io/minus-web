# minus.email

The website for Minus, built with [Eleventy](https://www.11ty.dev). You need Node.js 18 or newer.

```bash
npm install
npm run dev      # http://localhost:8080, updates as you save, shows drafts
npm run build    # writes the finished site to _site/
```

## Adding a page

Put a Markdown file in `src`. `src/privacy.md` becomes `minus.email/privacy`, with the same header, footer and style as the rest, and is added to the sitemap.

```markdown
---
title: Privacy policy
description: One sentence for search results.
draft: true
---

The text goes here.
```

Remove `draft: true` when the page is ready. Link to it from `src/_includes/base.njk`.

## Adding a blog post

Put a Markdown file in `src/blog`, named with its date. `src/blog/2027-01-15-first-beta.md` becomes `minus.email/blog/first-beta`.

```markdown
---
title: The first beta
draft: true
---

The post goes here.
```

Remove `draft: true` to publish it with the next push to `main`. The first published post also adds the "Blog" link to the menu, the list at `minus.email/blog/` and the feed at `minus.email/feed.xml`. Pictures go next to the post in `src/blog`.

## Where things are

- `src/index.njk`: the home page
- `src/blog/`: the posts. `src/blog.njk` is the list of them
- `src/_includes/`: the page frame (`base.njk`), the layout for text pages (`page.njk`) and for posts (`post.njk`)
- `src/_data/beta.js`: the address for beta requests and the email the button starts
- `src/static/`: styles, fonts, images and the sample inbox (`demo.js`)

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/pages.yml`). In the repository's settings, under Pages, the source must be "GitHub Actions" and the custom domain `minus.email`.
