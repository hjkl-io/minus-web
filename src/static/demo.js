// The sample inbox on the home page. It imitates the app: the same keys, the
// same swipes and the same words. Nothing is sent or stored.
{
const $ = id => document.getElementById(id);
const demo = $('demo'), rows = $('rows'), pane = $('pane'), menu = $('menu'), pill = $('pill');
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const narrow = matchMedia('(max-width:760px)');

// The app's own sample mail: two invented accounts in one list.
const accounts = {
  personal: { color: '#E07A1F', labels: ['Home', 'Travel', 'Receipts'] },
  work: { color: '#2F5BEA', labels: ['Launch', 'Finance', 'Customers'] },
};
const mail = () => [
  { of: 'work', who: 'Priya Raman, Maya Chen', sub: 'Launch plan: final review', fresh: true, star: true, labels: ['Launch'], msgs: [
    ['Priya Raman', '08:10', 'Alex, Maya,\n\nThe plan is in good shape. Two things are still open before Tuesday: the wording of the announcement, and who is on call for the first weekend.\n\nPriya'],
    ['Maya Chen', '11:00', 'I can take the first weekend. Jonas has offered to cover the second.'],
    ['Priya Raman', '13:04', 'Thank you, Maya. Alex, could you send the announcement for a last read before the review at eleven?\n\nPriya']] },
  { of: 'personal', who: 'Mina Okafor', sub: 'Dinner on Friday?', fresh: true, msgs: [
    ['Mina Okafor', 'Yesterday', 'Alex,\n\nAre you free on Friday evening? There’s a new place by the harbour, Olive & Thyme, and I managed to get a table for four at half past seven.\n\nMina'],
    ['You', 'Yesterday', 'Yes, count me in. Shall I bring Sam along?'],
    ['Mina Okafor', '12:56', 'Please do, that makes four. I’ll send the address on the day.\n\nMina']] },
  { of: 'work', who: 'Jonas Weber', sub: 'Design review notes', fresh: true, labels: ['Launch'], msgs: [
    ['Jonas Weber', '12:29', 'Notes from this morning.\n\nAgreed:\n- the empty state says what to do next\n- one accent colour, no shadows\n- the settings page loses its second column\n\nStill open: the icon for snoozed mail. I’ll bring three options on Thursday.']] },
  { of: 'personal', who: 'Lakeside Books', sub: 'Your order is on its way', fresh: true, labels: ['Receipts'], msgs: [
    ['Lakeside Books', '12:02', 'Your order 20417 has left our shop.\n\nThe Salt Path Atlas, 1 copy\nA Field Guide to Quiet Mornings, 1 copy\n\nIt should reach you in two to three working days.']] },
  { of: 'work', who: 'Fernhill Studio', sub: 'Invoice 4471 from Fernhill Studio', labels: ['Finance'], file: 'Invoice 4471.pdf', msgs: [
    ['Fernhill Studio', '10:35', 'Please find attached invoice 4471 for the illustration work delivered this month. Payment is due within thirty days.']] },
  { of: 'personal', who: 'Tomás Rivera', sub: 'Trail run on Sunday, 7am', star: true, msgs: [
    ['Tomás Rivera', '09:50', 'Meeting at the north car park at seven. The loop is about twelve kilometres and mostly shaded. Bring water, the café doesn’t open until nine.']] },
  { of: 'work', who: 'Sofia Alvarez', sub: 'Can you join the customer call on Thursday?', fresh: true, labels: ['Customers'], msgs: [
    ['Sofia Alvarez', '08:20', 'They have questions about the rollout that I’d rather you answered. It’s at ten and should take no more than forty minutes.\n\nSofia']] },
  { of: 'personal', who: 'Harbor Property Office', sub: 'Lease renewal: signed copy attached', labels: ['Home'], file: 'Lease 2027 signed.pdf', msgs: [
    ['Harbor Property Office', 'Yesterday', 'Dear Alex,\n\nThe countersigned lease for the coming year is attached. The rent is unchanged and the new term starts on the first of next month.\n\nHarbor Property Office']] },
].map((m, id) => ({ fresh: false, star: false, labels: [], ...m, id }));

let all, inbox, cur, open, picked, undo, timer, replying;

const thread = () => all[cur];
const targets = () => picked.size ? [...picked] : cur == null ? [] : [cur];

function start() {
  all = mail(); inbox = all.map(m => m.id); picked = new Set(); cur = 0; replying = false;
  open = !narrow.matches; if (open) all[0].fresh = false;
  say(''); closeMenu(); draw(); drawPane();
}

function draw() {
  const hadFocus = rows.contains(document.activeElement);
  rows.innerHTML = inbox.map(id => {
    const m = all[id];
    return `<div class="slot"><button type="button" class="row${m.fresh ? ' new' : ''}${id === cur && (open || !narrow.matches) ? ' on' : ''}${picked.has(id) ? ' picked' : ''}" data-id="${id}" style="--edge:${accounts[m.of].color}">
      <span class="who"><em>${picked.has(id) ? '✓ ' : ''}${m.who}</em><time>${m.msgs.at(-1)[1]}</time></span>
      <span class="sub">${m.star ? '<span class="star">★</span> ' : ''}${m.sub}</span>
      <span class="snip">${esc(m.msgs.at(-1)[2].replace(/\s+/g, ' '))}</span></button></div>`;
  }).join('') || '<div class="zero" style="height:360px"><b>Inbox zero.</b>Nothing is waiting.</div>';
  $('bar').style.setProperty('--left', inbox.length / all.length);
  $('left').textContent = inbox.length ? `${inbox.length} in the inbox` : 'Inbox zero.';
  demo.classList.toggle('open', open && inbox.length > 0);
  const row = rows.querySelector('.on');
  if (hadFocus) (row || demo).focus({ preventScroll: true });
  if (row) {
    const list = rows.parentElement, r = row.getBoundingClientRect(), l = list.getBoundingClientRect();
    if (r.bottom > l.bottom) list.scrollTop += r.bottom - l.bottom;
    if (r.top < l.top + 50) list.scrollTop -= l.top + 50 - r.top;
  }
}

function drawPane() {
  const inside = pane.contains(document.activeElement);
  if (!open || cur == null) {
    pane.innerHTML = inbox.length ? '<div class="zero">Press Return to open the message.</div>' : '';
    if (inside) demo.focus({ preventScroll: true });
    return;
  }
  const m = thread();
  pane.innerHTML = `<div class="tools"><button type="button" class="back" data-do="escape">Back</button><button type="button" data-do="e">Archive</button><button type="button" data-do="h">Snooze</button><button type="button" data-do="r">Reply</button></div>
    <h3>${m.star ? '<span style="color:var(--link)">★</span> ' : ''}${m.sub}</h3>${m.labels.map(l => `<span class="tag">${l}</span> `).join('')}
    ${m.msgs.map(([who, time, text]) => `<div class="msg"><div class="from"><b>${who}</b><time>${time}</time></div><p>${esc(text)}</p></div>`).join('')}
    ${m.file ? `<span class="tag">${m.file}</span>` : ''}
    ${replying ? `<form><textarea id="reply" aria-label="Your reply" placeholder="Reply to ${m.msgs.findLast(x => x[0] !== 'You')[0]}"></textarea><button class="go">Send</button></form>` : ''}`;
  pane.scrollTop = replying ? pane.scrollHeight : 0;
  if (replying) $('reply').focus({ preventScroll: true });
  else if (inside) demo.focus({ preventScroll: true });
}

function say(text, back) {
  clearTimeout(timer); undo = back;
  pill.innerHTML = text ? `<span>${text}</span>${back ? '<button type="button">Undo</button>' : ''}` : '';
  if (text) timer = setTimeout(() => say(''), 5000);
}

// Mail leaves the inbox; the next message takes its place.
function leave(ids, word) {
  if (!ids.length) return;
  const before = [...inbox], was = cur, wasOpen = open;
  const at = inbox.indexOf(cur);
  inbox = inbox.filter(id => !ids.includes(id));
  if (!inbox.includes(cur)) cur = before.slice(at).concat(before.slice(0, at).reverse()).find(id => inbox.includes(id)) ?? null;
  picked.clear(); replying = false;
  if (narrow.matches || cur == null) open = false;
  if (open) thread().fresh = false;
  say(word, () => { inbox = before; cur = was; open = wasOpen; draw(); drawPane(); });
  draw(); drawPane();
}

function show(id) { cur = id; open = true; replying = false; all[id].fresh = false; draw(); drawPane(); }
function move(by) {
  const next = inbox[Math.max(0, Math.min(inbox.length - 1, inbox.indexOf(cur) + by))];
  if (next == null || next === cur) return;
  if (open) show(next); else { cur = next; draw(); }
}

function ask(title, choices, act) {
  menu.innerHTML = `<p>${title}</p>` + choices.map((c, i) => `<button type="button" data-i="${i}">${c}</button>`).join('');
  menu.hidden = false; menu.act = i => { closeMenu(); act(choices[i]); };
  menu.querySelector('button').focus({ preventScroll: true });
}
function closeMenu() {
  const inside = menu.contains(document.activeElement);
  menu.hidden = true;
  if (inside) demo.focus({ preventScroll: true });
}

const does = {
  j: () => move(1), k: () => move(-1),
  e: () => leave(targets(), 'Archived'),
  h: (ids = targets()) => ids.length && ask('Snooze until', ['In 3 hours', 'Tomorrow morning', 'Saturday morning', 'Monday morning'], () => leave(ids, 'Snoozed')),
  s: () => { const t = targets(); const on = t.some(i => !all[i].star); t.forEach(i => all[i].star = on); picked.clear(); draw(); drawPane(); },
  u: () => { const t = targets(); const on = t.some(i => !all[i].fresh); t.forEach(i => all[i].fresh = on); picked.clear(); draw(); },
  l: () => {
    const t = targets();
    if (!t.length) return;
    const of = all[t[0]].of;
    if (t.some(i => all[i].of !== of)) return say('Select messages of one account to label them.');
    ask('Label', accounts[of].labels, l => {
      const on = t.some(i => !all[i].labels.includes(l));
      t.forEach(i => { all[i].labels = all[i].labels.filter(x => x !== l).concat(on ? l : []); });
      picked.clear(); draw(); drawPane(); say(`${on ? 'Labelled' : 'Removed from'} ${l}`);
    });
  },
  x: () => { if (cur != null) { picked.has(cur) ? picked.delete(cur) : picked.add(cur); draw(); } },
  r: () => { if (cur != null) { open = true; replying = true; thread().fresh = false; draw(); drawPane(); } },
  enter: () => cur != null && show(cur),
  escape: () => {
    if (!menu.hidden) closeMenu();
    else if (replying) { replying = false; drawPane(); }
    else if (picked.size) { picked.clear(); draw(); }
    else if (open) { open = false; draw(); drawPane(); }
  },
};

const names = [['j', 'Next'], ['k', 'Previous'], ['e', 'Archive'], ['h', 'Snooze'], ['l', 'Label'], ['s', 'Star'], ['u', 'Unread'], ['x', 'Select'], ['r', 'Reply']];
$('pad').innerHTML = names.map(([k, n]) => `<button type="button" data-do="${k}"><kbd>${k.toUpperCase()}</kbd>${n}</button>`).join('');

let seen = false;
const watch = new IntersectionObserver(([e]) => seen = e.isIntersecting, { threshold: .35 });
watch.observe(demo);

document.addEventListener('keydown', e => {
  const key = e.key.toLowerCase();
  if (e.target.id === 'reply') {
    if (key === 'enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); e.target.form.requestSubmit(); }
    if (key === 'escape') does.escape();
    return;
  }
  if (e.metaKey || e.ctrlKey || e.altKey || !seen) return;
  const inside = demo.contains(document.activeElement);
  if (!menu.hidden) {
    const items = [...menu.querySelectorAll('button')], at = items.indexOf(document.activeElement);
    const by = { arrowdown: 1, j: 1, arrowup: -1, k: -1 }[key];
    if (by) { e.preventDefault(); items[(at + by + items.length) % items.length].focus(); }
    if (key === 'escape') does.escape();
    return;
  }
  const go = { arrowdown: 'j', arrowup: 'k', escape: 'escape' }[key];
  // Arrows, Return and Escape stay the page's own until the inbox has focus.
  const act = inside && go ? go : inside && key === 'enter' && e.target === demo ? 'enter' : names.some(n => n[0] === key) ? key : null;
  if (!act) return;
  e.preventDefault();
  does[act]();
  const b = $('pad').querySelector(`[data-do="${act}"]`);
  if (b) { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 160); }
});

for (const part of [$('pad'), pane]) part.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b) does[b.dataset.do](); });
menu.addEventListener('click', e => { const b = e.target.closest('button'); if (b) menu.act(b.dataset.i); });
pill.addEventListener('click', e => { if (e.target.closest('button')) { const back = undo; say(''); back(); } });
$('again').addEventListener('click', start);
pane.addEventListener('submit', e => {
  e.preventDefault();
  const m = thread(), text = $('reply').value.trim();
  if (!text) return;
  m.msgs.push(['You', 'Now', text]); replying = false; drawPane();
  say('Sent', () => { m.msgs.pop(); show(m.id); replying = true; drawPane(); $('reply').value = text; });
});

// A drag sideways on a row: right snoozes, left archives.
let drag, dragged = false;
rows.addEventListener('pointerdown', e => {
  const row = e.target.closest('.row');
  dragged = false;
  if (row && e.button === 0) drag = { row, x: e.clientX, y: e.clientY, dx: 0 };
});
addEventListener('pointermove', e => {
  if (!drag) return;
  drag.dx = e.clientX - drag.x;
  if (!dragged && (Math.abs(drag.dx) < 8 || Math.abs(drag.dx) < Math.abs(e.clientY - drag.y))) return;
  dragged = true;
  drag.row.style.transform = `translateX(${drag.dx}px)`;
  drag.row.parentElement.className = 'slot ' + (drag.dx > 0 ? 'r' : 'l');
});
const drop = e => {
  if (!drag) return;
  const { row, dx } = drag; drag = null;
  if (!dragged) return;
  row.style.transform = ''; row.parentElement.className = 'slot';
  if (e.type === 'pointercancel' || Math.abs(dx) < 64) return;
  const id = +row.dataset.id;
  if (dx < 0) leave([id], 'Archived'); else does.h([id]);
};
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
rows.addEventListener('click', e => { const row = e.target.closest('.row'); if (row && !dragged) show(+row.dataset.id); dragged = false; });

narrow.addEventListener('change', () => { open = !narrow.matches && inbox.length > 0; replying = false; draw(); drawPane(); });
start();

const use = { u: 'Read or unread', r: 'Reply', e: 'Archive', s: 'Star', h: 'Snooze', j: 'Next', k: 'Previous', l: 'Label', x: 'Select', c: 'New message', '/': 'Search' };
$('board').innerHTML = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm,/'].map((line, n) => [...line].map((k, i) =>
  `<li class="${i ? '' : ['', 'a', 'z'][n]}${use[k] ? ' use"' : '" aria-hidden="true"'}><b>${k.toUpperCase()}</b>${use[k] ? `<span>${use[k]}</span>` : ''}</li>`).join('')).join('');
}
