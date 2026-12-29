// The keyboard on the home page: every letter, with what the ones Minus uses do.
const use = { u: 'Read or unread', r: 'Reply', e: 'Archive', s: 'Star', h: 'Snooze', j: 'Next', k: 'Previous', l: 'Label', x: 'Select', c: 'New message', '/': 'Search' };
const indent = ['', 'a', 'z'];

export default ['qwertyuiop', 'asdfghjkl', 'zxcvbnm,/'].flatMap((line, n) =>
  [...line].map((key, i) => ({ key: key.toUpperCase(), use: use[key], indent: i ? '' : indent[n] })));
