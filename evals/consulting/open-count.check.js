/* Eval case "open-count": paste into the shell page (index.html#2 of fixtures/focus-step, assets copied in),
   after it has loaded. Resolves to {pass, fails[]}. The fixture has step 1 answered, step 2 open and
   remaining 1, so the pill must read "Question 2 · 1 decided, 2 open", the question list must say
   "1 more open, not asked yet." and nothing may say "of about". */
(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id), fails = [];
  const nav = $('nav').textContent;
  if (!nav.includes('Question 2 · 1 decided, 2 open')) fails.push('pill reads "' + nav.trim() + '"');
  location.hash = '#1'; await wait(1000);
  if (!$('nav').textContent.includes('Question 1 · 1 decided, 2 open')) fails.push('step 1 pill reads "' + $('nav').textContent.trim() + '"');
  location.hash = '#2'; await wait(1000);
  const pill = [...$('nav').querySelectorAll('button')].find(b => /Question/.test(b.textContent));
  if (pill) { pill.click(); await wait(400); }
  const list = $('list').textContent;
  if (!list.includes('1 more open, not asked yet.')) fails.push('question list lacks "1 more open, not asked yet."');
  if (/of about|more to come/i.test(document.body.textContent + list)) fails.push('old count wording is still shown');
  if ($('list').open) $('list').close();
  return JSON.stringify({ pass: !fails.length, fails });
})()
