/* Eval case "redesign": paste into the shell page (index.html#2 of fixtures/redesign, assets copied in), after
   it has loaded, at 390×844 and again at 1280×800. Resolves to {pass, fails[]}. Checks the page's structure:
   one column with no sidebar, no "Decisions so far" drawer, no arrows or search box, one accent colour
   (blue) and nothing else coloured, the "Question <n> of <m>" count and its menu, the choice cards with the
   grey Recommended badge on card 1, the "Show the whole thing" row, the read-only answered step, and no
   horizontal scroll. The fixture: "Habit app", step 1 answered "Today", step 2 open, remaining 3. */
(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id), fails = [];
  const vis = e => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
  const shown = (d, id) => vis(d.getElementById(id));
  const body = () => document.body.innerText;
  // structure: no drawer, no sidebar, no arrows, no search
  if (/Decisions so far/.test(body()) || document.querySelector('details, .sofar, #sofar')) fails.push('a "Decisions so far" drawer exists');
  if (document.querySelector('input[type=search], .find')) fails.push('a search box exists');
  if ([...document.querySelectorAll('button')].some(b => /Previous question|Next question/.test(b.getAttribute('aria-label') || ''))) fails.push('arrows exist');
  if (document.querySelector('aside, .side, .split')) fails.push('a sidebar exists');
  const main = document.querySelector('main'), kids = [...main.children].filter(vis);
  const xs = new Set(kids.map(k => Math.round(k.getBoundingClientRect().left)));
  if (xs.size !== 1) fails.push('main is not one column (' + [...xs].join(',') + ')');
  if (main.getBoundingClientRect().width > 721) fails.push('main is wider than 720px');
  // one accent: every coloured (non-grey) computed colour in the shell is the accent
  const acc = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().toLowerCase();
  const hex = c => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return v; };
  const A = (() => { const t = document.createElement('i'); t.style.color = acc; document.body.append(t); const c = hex(getComputedStyle(t).color); t.remove(); return c; })();
  const odd = new Set();
  for (const e of document.querySelectorAll('#app *')) {
    if (!vis(e)) continue; const cs = getComputedStyle(e);
    for (const p of ['color', 'background-color', 'border-top-color', 'outline-color']) {
      const v = hex(cs[p.replace(/-([a-z])/g, (_, c) => c.toUpperCase())]); if (!v || (v.length > 3 && v[3] === 0)) continue;
      const [r, g, b] = v, chroma = Math.max(r, g, b) - Math.min(r, g, b);
      if (chroma <= 12) continue; // grey
      const near = Math.abs(r - A[0]) + Math.abs(g - A[1]) + Math.abs(b - A[2]) < 40;
      const tint = p === 'background-color' && e.classList.contains('on'); // the picked card's 6% accent wash
      if (!near && !tint) odd.add(p + ' ' + cs[p.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] + ' on ' + (e.id || e.className || e.tagName));
    }
  }
  if (!/^#0070f3$|^#3291ff$/.test(acc)) fails.push('accent is ' + acc);
  if (odd.size) fails.push('colour other than the accent: ' + [...odd].slice(0, 3).join('; '));
  const missing = ['count', 'cnt', 'menu', 'cards', 'panel', 'restbtn', 'frame'].filter(id => !$(id));
  if (missing.length) { fails.push('missing: ' + missing.join(', ')); return JSON.stringify({ pass: false, fails }); }
  // count and menu
  if ($('cnt').textContent !== 'Question 2 of 5') fails.push('count reads "' + $('cnt').textContent + '"');
  if (/decided|of about/.test(body())) fails.push('old count wording is shown');
  $('count').click(); await wait(300);
  if ($('menu').hidden) fails.push('count did not open the menu');
  else {
    const m = $('menu').innerText;
    if (!/Where does the list start\?[\s\S]*Today/.test(m)) fails.push('menu lacks step 1 with its answer');
    if (!/How do you tick a habit off\?[\s\S]*Open/.test(m)) fails.push('menu lacks the open step');
    if (!/3 more open, not asked yet\./.test(m)) fails.push('menu lacks "3 more open, not asked yet."');
    const r = $('menu').querySelector('.a.open'); if (!r || getComputedStyle(r).color === getComputedStyle($('q')).color) fails.push('"Open" is not in the accent');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await wait(100);
    if (!$('menu').hidden) fails.push('Escape did not close the menu');
  }
  // cards
  const cs = [...document.querySelectorAll('#cards [role=radio]')];
  if (cs.length !== 2) fails.push('expected 2 choice cards, got ' + cs.length);
  if (!cs[0] || !cs[0].querySelector('.badge') || cs.slice(1).some(c => c.querySelector('.badge'))) fails.push('Recommended badge is not on card 1 only');
  if (!cs[0] || cs[0].getAttribute('aria-checked') !== 'true') fails.push('card 1 is not picked by default');
  const f = $('frame').contentDocument;
  if (!shown(f, 'list') || shown(f, 'day') || shown(f, 'add')) fails.push('the frame does not show only the question\'s part');
  if (cs[1]) { cs[1].click(); await wait(500); if (f.documentElement.dataset.option !== '2') fails.push('picking card 2 did not switch the prototype'); if (!document.querySelector('#cards [data-opt="2"].on')) fails.push('card 2 not picked'); }
  // the whole thing row
  const row = $('restbtn');
  if (!vis(row) || !/Show the whole thing/.test(row.textContent) || row.getAttribute('aria-expanded') !== 'false') fails.push('"Show the whole thing" row missing or open');
  else {
    if (!$('panel').contains(row) || row !== $('panel').lastElementChild) fails.push('the row is not at the foot of the box');
    row.click(); await wait(500);
    if (!shown(f, 'day') || !shown(f, 'add') || !shown(f, 'list')) fails.push('the row did not show the whole thing');
    if (f.documentElement.dataset.option !== '2') fails.push('the whole thing is not at option 2');
    row.click(); await wait(300);
    if (shown(f, 'day')) fails.push('the row did not go back to the part');
  }
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) fails.push('horizontal scroll');
  // answered step: read-only, chosen card picked, the others dimmed
  location.hash = '#1'; await wait(1500);
  if ($('cnt').textContent !== 'Question 1 of 5') fails.push('step 1 count reads "' + $('cnt').textContent + '"');
  const c1 = [...document.querySelectorAll('#cards [role=radio]')];
  if (!c1[0] || c1[0].getAttribute('aria-checked') !== 'true' || c1.some(c => c.getAttribute('aria-disabled') !== 'true')) fails.push('answered step is not read-only with its choice picked');
  if (c1[1]) { c1[1].click(); await wait(200); if (document.querySelectorAll('#cards [role=radio]')[1].getAttribute('aria-checked') === 'true') fails.push('an answered step can be re-picked'); }
  if (!$('restbtn').hidden && $('restbtn').getAttribute('aria-expanded') !== 'false') fails.push('the whole thing did not start closed on a new step');
  location.hash = '#2'; await wait(1000);
  return JSON.stringify({ pass: !fails.length, fails });
})()
