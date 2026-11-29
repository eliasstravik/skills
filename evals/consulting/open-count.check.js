/* Eval case "open-count": paste into the shell page (index.html#2 of fixtures/focus-step, assets copied in),
   after it has loaded. Resolves to {pass, fails[]}. The fixture has 2 steps (step 1 answered, step 2 open)
   and remaining 1, so the count must read "Question 2 of 3" (m = every step, retired too, plus remaining),
   step 1 must read "Question 1 of 3", the question menu must say "1 more open, not asked yet." and nothing
   may show the older wordings ("of about", "decided, … open"). */
(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id), fails = [];
  const cnt = () => ($('cnt') || {}).textContent || '';
  if (cnt() !== 'Question 2 of 3') fails.push('count reads "' + cnt() + '"');
  location.hash = '#1'; await wait(1000);
  if (cnt() !== 'Question 1 of 3') fails.push('step 1 count reads "' + cnt() + '"');
  location.hash = '#2'; await wait(1000);
  if ($('count')) { $('count').click(); await wait(300); }
  const menu = ($('menu') || {}).textContent || '';
  if (!menu.includes('1 more open, not asked yet.')) fails.push('question menu lacks "1 more open, not asked yet."');
  if (/of about|more to come|decided,/i.test(document.body.textContent)) fails.push('old count wording is still shown');
  if ($('count') && !$('menu').hidden) $('count').click();
  return JSON.stringify({ pass: !fails.length, fails });
})()
