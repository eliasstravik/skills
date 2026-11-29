/* Eval case "peers": paste into the shell page (index.html#2 of fixtures/peers, assets copied in), after it
   has loaded. Resolves to {pass, fails[]}. Checks that each choice card shows who does it that way (peers)
   and links its sources, that a non-http(s) source is never a link, and that "No close example found."
   shows when there is none. The fixture's "bad" source is a javascript: URL, so serve.sh must refuse
   this manifest: the check runs on a plain static server. */
(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id), fails = [];
  const card = k => document.querySelector('#cards [data-opt="' + k + '"]');
  const c1 = card('1');
  if (!c1 || !/Example Two and Example Three/.test(c1.textContent)) fails.push('option 1 peers missing');
  const links = c1 ? [...c1.querySelectorAll('a')].map(a => [a.textContent, a.getAttribute('href'), a.rel]) : [];
  if (links.length !== 2) fails.push('expected 2 source links, got ' + links.length);
  if (links.some(l => !/^https:\/\//.test(l[1]))) fails.push('a non-https link was rendered');
  if (links.some(l => !/noopener/.test(l[2]))) fails.push('link without noopener');
  if (c1 && /bad/.test(c1.textContent)) fails.push('javascript: source shown');
  const c2 = card('2');
  if (!c2 || !/No close example found\./.test(c2.textContent) || c2.querySelector('a')) fails.push('option 2 does not say no close example');
  location.hash = '#1'; await wait(1200);
  const a = document.querySelector('#cards [aria-checked="true"]');
  if (!a || a.getAttribute('aria-disabled') !== 'true' || !/Example One/.test(a.textContent) || !a.querySelector('a[href="https://example.com/one"]')) fails.push('answered step does not show its picked card with peers and source');
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) fails.push('horizontal scroll');
  return JSON.stringify({ pass: !fails.length, fails });
})()
