// Every page is written to name.html, which GitHub Pages serves at /name.
export default {
  permalink: data => data.page.filePathStem.replace(/^\//, '') + '.html',
  layout: 'page.njk',
  root: '',
};
