/* Eval case "peers": paste into the shell page (index.html#2 of fixtures/peers, assets copied in), after it
   has loaded. Resolves to {pass, fails[]}. Checks that each option's explanation shows who does it that way
   (peers) and links its sources, that a non-http(s) source is never a link, and that "No close example
   found." shows when there is none. The fixture's "bad" source is a javascript: URL, so serve.sh must refuse
   this manifest: the check runs on a plain static server. */
(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id), fails = [];
  const sub = () => $('sub');
  document.querySelector('#seg [data-opt="1"]').click(); await wait(400);
  if (!/Example Two and Example Three/.test(sub().textContent)) fails.push('option 1 peers missing');
  const links = [...sub().querySelectorAll('a')].map(a => [a.textContent, a.getAttribute('href'), a.rel]);
  if (links.length !== 2) fails.push('expected 2 source links, got ' + links.length);
  if (links.some(l => !/^https:\/\//.test(l[1]))) fails.push('a non-https link was rendered');
  if (links.some(l => !/noopener/.test(l[2]))) fails.push('link without noopener');
  if (/bad/.test(sub().textContent)) fails.push('javascript: source shown');
  document.querySelector('#seg [data-opt="2"]').click(); await wait(400);
  if (!/No close example found\./.test(sub().textContent) || sub().querySelector('a')) fails.push('option 2 does not say no close example');
  location.hash = '#1'; await wait(1200);
  if (!/You chose/.test(sub().textContent) || !/Example One/.test(sub().textContent) || !sub().querySelector('a[href="https://example.com/one"]')) fails.push('answered step does not show its peers and source');
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) fails.push('horizontal scroll');
  return JSON.stringify({ pass: !fails.length, fails });
})()
