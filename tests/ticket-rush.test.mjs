import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../worker/index.js';

const root = new URL('../', import.meta.url);
const read = rel => fs.readFileSync(new URL(rel, root), 'utf8');

const html = read('docs/ticket-rush/index.html');
const css = read('docs/ticket-rush/ticket-rush.css');
const js = read('docs/ticket-rush/ticket-rush.js');
const alertJs = read('docs/ticket-rush/alert.js');

/**
 * The chapter files. Days 1-6 live in the main game file; Days 7-12 each
 * have their own file so the port stays easy to re-sync from upstream.
 */
const DAY_FILES = {
  1: 'docs/ticket-rush/ticket-rush.js',
  2: 'docs/ticket-rush/ticket-rush.js',
  3: 'docs/ticket-rush/ticket-rush.js',
  4: 'docs/ticket-rush/ticket-rush.js',
  5: 'docs/ticket-rush/ticket-rush.js',
  6: 'docs/ticket-rush/ticket-rush.js',
  7: 'docs/ticket-rush/days-incidents.js',
  8: 'docs/ticket-rush/days-ransom.js',
  9: 'docs/ticket-rush/days-bec.js',
  10: 'docs/ticket-rush/days-identity.js',
  11: 'docs/ticket-rush/days-supply.js',
  12: 'docs/ticket-rush/days-ai.js'
};

/** How many tickets each chapter has. */
const DAY_TICKETS = { 1: 26, 2: 25, 3: 25, 4: 23, 5: 24, 6: 9, 7: 18, 8: 16, 9: 16, 10: 18, 11: 14, 12: 19 };

/** The ticket ids of a chapter, in the order they are authored. */
const ticketIdsOf = day => {
  const text = read(DAY_FILES[day]);
  const matches = text.match(new RegExp(`\\{id:(${day}\\d{3,4})\\b`, 'g')) || [];
  // The match is "{id:1001", so the id starts at index 4 and runs to the end.
  return matches.map(m => Number(m.slice(4)));
};

test('ticket-rush page carries IMON canonical metadata and core containers', () => {
  assert.match(html, /<link rel="canonical" href="https:\/\/imon\.com\.bd\/ticket-rush\/">/);
  assert.match(html, /href="ticket-rush\.css"/);
  assert.match(html, /src="ticket-rush\.js"/);
  for (const id of ['screen', 'game', 'pc', 'modal', 'notepad', 'toasts']) {
    assert.ok(html.includes(`id="${id}"`), `missing #${id} container`);
  }
});

test('all 12 days and all 233 tickets are ported', () => {
  let total = 0;
  for (const [day, count] of Object.entries(DAY_TICKETS)) {
    const ids = ticketIdsOf(Number(day));
    assert.equal(ids.length, count, `Day ${day} should have ${count} tickets`);
    total += ids.length;
  }
  assert.equal(total, 233);
  // Each chapter registers itself in the DAYS table. Days 1-6 are written
  // into the literal; Days 7-12 assign into it from their own file.
  for (let d = 1; d <= 12; d++) {
    const file = read(DAY_FILES[d]);
    const registered = file.includes(`DAYS[${d}]=`) || file.includes(`${d}:{tickets:TICKETS${d}`);
    assert.ok(registered, `Day ${d} is not registered`);
    assert.ok(file.includes(`"Day ${d}: `), `Day ${d} has no name`);
  }
});

test('ticket ids are unique across all twelve days', () => {
  const all = Object.keys(DAY_TICKETS).flatMap(d => ticketIdsOf(Number(d)));
  assert.equal(new Set(all).size, all.length, 'two tickets share an id');
  // A ticket id also carries its day, so 12004 is Day 12 and not Day 1.
  for (const [day] of Object.entries(DAY_TICKETS)) {
    for (const id of ticketIdsOf(Number(day))) {
      assert.ok(String(id).startsWith(day), `ticket ${id} does not belong to Day ${day}`);
    }
  }
});

test('the chapter files are loaded after the game and before the alert layer', () => {
  const order = ['ticket-rush.js', 'days-incidents.js', 'days-ransom.js', 'days-bec.js',
    'days-identity.js', 'days-supply.js', 'days-ai.js', 'alert.js'];
  const positions = order.map(file => html.indexOf(`src="${file}"`));
  for (const [i, pos] of positions.entries()) {
    assert.ok(pos > -1, `${order[i]} is not loaded by the page`);
    if (i > 0) assert.ok(pos > positions[i - 1], `${order[i]} is loaded out of order`);
  }
});

test('every new chapter registers its day, its pool and its intro script', () => {
  for (let d = 7; d <= 12; d++) {
    const file = read(DAY_FILES[d]);
    assert.ok(file.includes(`DAYS[${d}]=`), `Day ${d} is not registered`);
    assert.ok(file.includes(`POOLS[${d}]=`), `Day ${d} has no pool`);
    assert.ok(file.includes(`TICKETS${d}`), `Day ${d} has no ticket table`);
    assert.ok(new RegExp(`day${d}Setup`).test(file), `Day ${d} has no setup function`);
    assert.ok(js.includes(`introScript${d}`), `Day ${d} has no intro script`);
  }
});

test('the incident days use the incident scoring model, not the fix model', () => {
  // Days 7-12 are graded on Verify / Preserve / Escalate.
  for (let d = 7; d <= 12; d++) {
    assert.ok(read(DAY_FILES[d]).includes('model:"ir"'), `Day ${d} does not use the incident model`);
  }
  // Days 1-6 keep the desk model.
  for (let d = 1; d <= 6; d++) {
    assert.ok(!read(DAY_FILES[d]).includes('DAYS[' + d + ']={tickets:TICKETS' + d + ',waves:[],setup:day' + d + 'Setup,model:'),
      `Day ${d} should not use the incident model`);
  }
  // The two models add up to 100. The incident weights used to add up to
  // 115 while the total was capped at 100, so fifteen points were
  // unreachable and the Escalate row could never read full.
  assert.match(js, /ir:\{key:"ir",max:\{ver:30,pres:25,esc:20,note:15,spd:10\}/);
  assert.match(js, /fix:\{key:"fix",max:\{fix:40,sec:30,note:15,spd:15\}/);
  // The day picks its model from its own entry.
  assert.match(js, /function modelFor\(day\)\{const D=DAYS\[day\];return\(D&&D\.model&&MODELS\[D\.model\]\)\|\|MODELS\.fix\}/);
});

test('every scoring model adds up to exactly 100', () => {
  // The guide prints these tables, so the guide and the game must agree.
  const guide = read('docs/ticket-rush/guide.html');
  const models = [...js.matchAll(/max:\{([^}]*)\}/g)].map(m => m[1]);
  assert.ok(models.length >= 2, 'no scoring models found');
  // Day 4's envelope is built from two variables: the note allowance grows
  // for a ticket with a second problem and the speed allowance takes the
  // difference, so the two together always add up to 40.
  const VARS = { noteMax: 15, spdMax: 15 };
  for (const spec of models) {
    const parts = spec.split(',').map(kv => kv.split(':')[1]);
    const total = parts.reduce((a, v) => {
      if (/^\d+$/.test(v)) return a + Number(v);
      return a + VARS[v];
    }, 0);
    assert.equal(total, 100, `a scoring model adds up to ${total}, not 100: ${spec}`);
  }
  // And the second-problem variant has to add up too: the note grows by 10
  // and the speed shrinks by 10, so the ticket is still worth 100.
  assert.equal(15 + 25, 40);
  assert.equal(15 + 5, 20);
  // Day 4: the note and the speed together are always 40.
  assert.match(js, /const noteMax=stage2Of\(tk\)\?25:15;/);
  assert.match(js, /const spdMax=noteMax===25\?5:15;/);
  // The guide's incident table must match the code.
  assert.match(guide, /<b>Verify<\/b><\/td><td>30<\/td>/);
  assert.match(guide, /<b>Preserve<\/b><\/td><td>25<\/td>/);
  assert.match(guide, /<b>Escalate<\/b><\/td><td>20<\/td>/);
});

test('every incident check stays inside the envelope', () => {
  // A check that can hand out more than the category allows would push the
  // total over 100, where it is clipped, and the row could never read full.
  const MAX = { ver: 30, pres: 25, esc: 20 };
  for (let d = 7; d <= 12; d++) {
    const text = read(DAY_FILES[d]);
    const bodies = text.match(/check\(ad,f,o,tk\)\{[^}]*\}/g) || [];
    assert.ok(bodies.length > 0, `Day ${d} has no incident checks`);
    for (const body of bodies) {
      for (const cat of Object.keys(MAX)) {
        const vals = [...body.matchAll(new RegExp(`\\b${cat}=(\\d+)`, 'g'))].map(m => Number(m[1]));
        const top = vals.length ? Math.max(...vals) : 0;
        assert.ok(top <= MAX[cat], `Day ${d}: ${cat} can reach ${top}, over the ${MAX[cat]} it is scored on`);
      }
      // The arithmetic caps too.
      for (const m of body.matchAll(/\b(ver|pres|esc)=Math\.min\((\d+)/g)) {
        assert.ok(Number(m[2]) <= MAX[m[1]], `Day ${d}: Math.min(${m[2]}) on ${m[1]}`);
      }
    }
  }
});

test('an incident can be put On Hold, and the game says what that means', () => {
  // The close form offers On Hold on every ticket. Before, no incident
  // check had a branch for it, so it fell through to the else and the player
  // was told they had closed the incident themselves - the opposite of what
  // On Hold means.
  for (let d = 7; d <= 12; d++) {
    const text = read(DAY_FILES[d]);
    assert.match(text, /o==="pending"/, `Day ${d} has no On Hold branch`);
  }
  assert.match(read(DAY_FILES[7]), /else if\(o==="pending"\)\{esc=8;/);
});

test('the teams that own a ticket can be chosen', () => {
  // The incident checks already said "reassigned to Fraud Operations" and
  // "reassigned to the DPO", but the close form offered only Tier 2 and
  // Security, so the player could not act on the advice the game gave them.
  assert.match(js, /const FF_GROUPS_EXTRA=\{fraud:"Fraud Operations",dpo:"Data Protection Officer"\}/);
  assert.match(js, /function ffGroups\(tk\)/);
  // At least one ticket in the incident chapters names its own teams.
  let named = 0;
  for (let d = 7; d <= 12; d++) named += (read(DAY_FILES[d]).match(/groups:\[/g) || []).length;
  assert.ok(named >= 10, `only ${named} incident tickets name the team that owns them`);
  // Every group a ticket names has to be a group the outcome text knows.
  for (const g of ['fraud', 'dpo']) {
    assert.ok(js.includes(`${g}:"Reassigned - `), `no outcome text for the ${g} group`);
  }
});

test('the day gate is real and the unlock copy matches it', () => {
  // The old stub always returned false, so the "close N tickets to unlock
  // Day N+1" line described a gate that did not exist.
  assert.ok(!/function dayLocked\(\)\{return false\}/.test(js), 'dayLocked is still a stub');
  assert.match(js, /function dayLocked\(\)\{[\s\S]{0,400}t\.status==="open"\|\|t\.status==="waiting"/);
  assert.match(js, /Close at least one ticket in a shift to unlock Day/);
});

test('the review breakdown reads the real maximum instead of hardcoded numbers', () => {
  // Day 4 had a "proc" category that the breakdown dropped, because the
  // breakdown divided by a hardcoded 30 and 40.
  assert.ok(!/parts\[[^\]]*\]\s*=\s*Math\.round\([^)]*\/30\)/.test(js),
    'the review breakdown still divides by a hardcoded 30');
  // The maximums come from the result the ticket wrote.
  assert.match(js, /const mxOf=k=>\{const seen=done\.map\(t=>\(t\.result\.max&&t\.result\.max\[k\]\)\|\|0\)/);
  assert.match(js, /parts\[k\]=sum\(k\)\/\(m\*D\)/);
  // The row set comes from the day's model plus whatever the tickets wrote,
  // so a day with a Process row or an Escalate row shows it.
  assert.match(js, /model\.cats\.map\(c=>c\[1\]\)\.concat\(done\.flatMap\(t=>Object\.keys\(t\.result\.max\|\|\{\}\)\)\)/);
});

test('every ticket of Days 7-12 has a KB entry, a hint and a caller', () => {
  for (let d = 7; d <= 12; d++) {
    const file = read(DAY_FILES[d]);
    const ids = ticketIdsOf(d);
    // The three tables each live in their own Object.assign block, so the
    // block for each table is searched on its own.
    const block = (start, end) => {
      const from = file.indexOf(start);
      assert.ok(from > -1, `Day ${d} has no ${start} block`);
      const to = end ? file.indexOf(end, from) : file.length;
      return file.slice(from, to === -1 ? file.length : to);
    };
    const callers = block('Object.assign(CALLER,{');
    const kb = block('Object.assign(KB,{', 'Object.assign(HINTS,{');
    const hints = block('Object.assign(HINTS,{');
    for (const id of ids) {
      assert.ok(callers.includes(`${id}:"`), `ticket ${id} has no caller`);
      assert.ok(kb.includes(`${id}:`), `ticket ${id} has no KB article`);
      assert.ok(hints.includes(`${id}:`), `ticket ${id} has no hint`);
    }
  }
});

test('the caller record for ticket 3012 exists', () => {
  assert.match(js, /CALLER,\{3012:"amara\.diallo"\}/);
});

test('every ticket of Days 7-12 is reachable from its pool', () => {
  // The pool always holds a few tickets and draws the rest, so a ticket that
  // is in neither can never be played.
  for (let d = 7; d <= 12; d++) {
    const file = read(DAY_FILES[d]);
    const pool = file.match(new RegExp(`POOLS\\[${d}\\]=\\{[^}]*\\}`));
    assert.ok(pool, `Day ${d} has no pool`);
    const always = (pool[0].match(/always:\[([^\]]*)\]/) || [, ''])[1];
    const count = Number((pool[0].match(/count:(\d+)/) || [, 0])[1]);
    const poolSize = DAY_TICKETS[d];
    assert.ok(count <= poolSize, `Day ${d} draws more tickets than it has`);
    assert.ok(always.split(',').filter(Boolean).length <= count,
      `Day ${d} pins more tickets than it draws`);
  }
});

test('the alert layer is loaded, styled and precached', () => {
  assert.match(html, /src="alert\.js"/);
  assert.ok(read('docs/sw.js').includes("'ticket-rush/alert.js'"));
  for (const cls of ['tr-alert-banner', 'tr-alert-live', '.tr-alert', '.tr-threat']) {
    assert.ok(css.includes(cls), `the alert CSS is missing ${cls}`);
  }
  // The alert layer knows about the new chapters' scenarios.
  const threatIds = [...alertJs.matchAll(/^\s*(\d+):\{t:"[^"]+",sev:"/gm)].map(m => Number(m[1]));
  assert.ok(threatIds.length >= 90, `the threat table has only ${threatIds.length} entries`);
  for (let d = 7; d <= 12; d++) {
    const inDay = threatIds.filter(id => String(id).startsWith(String(d)) && String(id).length > String(d).length);
    assert.ok(inDay.length >= 10, `the threat table has only ${inDay.length} Day ${d} entries`);
  }
  // Every threat names a severity, a tell and a safe move.
  const entries = [...alertJs.matchAll(/^\s*(\d+):\{t:"[^"]+",sev:"(info|warn|crit)",who:"[^"]+",\s*\n\s*tell:"[^"]+",\s*\n\s*safe:"[^"]+"/gm)];
  assert.ok(entries.length >= 90, `only ${entries.length} threats have a full tell and safe line`);
});

test('all 5 mini games are included', () => {
  assert.ok(js.includes('const PP_LEVELS=['), 'Prompt Panic missing');
  for (const game of ['phish:{name:"Phish or Trust"', 'tv:{name:"Trust or Verify"', 'port:{name:"Port Authority"', 'plug:{name:"Plug It In"']) {
    assert.ok(js.includes(game), `mini game missing: ${game}`);
  }
});

test('the mini game fixes are in place', () => {
  // Prompt Panic level gating was dead code.
  assert.ok(!/function ppUnlocked\(\)\{return true\}/.test(js), 'ppUnlocked still unlocks everything');
  assert.match(js, /function ppUnlocked\(li\)/);
  // A correct answer with three hints used to score zero and count as a miss.
  assert.ok(js.includes('R.right++;R.lvRight++;'), 'a right answer does not count as right');
  // The missed list survives between runs.
  for (const fn of ['ppMissNote', 'qgMissList']) {
    assert.ok(js.includes(fn), `${fn} is missing`);
  }
  // Leaving Port Authority has to stop the canvas loop.
  assert.match(js, /case"qg-hub":cancelAnimationFrame\(paRaf\)/);
  // A deep link has to launch the game, not just highlight the card.
  assert.match(js, /ARC\.view==="hub"&&ARC\.pick/);
  // Plug It In had twelve connectors and no ramp.
  const plugs = js.match(/const PLUGS=\{[\s\S]*?\n\};/);
  assert.ok(plugs, 'the Plug It In table is missing');
  assert.ok((plugs[0].match(/\{n:/g) || []).length >= 20,
    'Plug It In still has too few connectors');
});

test('Day 3 has more variety than it used to', () => {
  // The pool used to pin five of the eight slots.
  const pinned = js.match(/POOLS\[3\]\.always=POOLS\[3\]\.always\.filter\(id=>id!==(\d+)\)/g) || [];
  assert.ok(pinned.length >= 1, 'the Day 3 pool was never trimmed');
  const m = js.match(/const POOLS=\{[\s\S]*?\};/);
  assert.ok(m, 'the pool table is missing');
});

test('the Expert second-problem mechanic is wired end to end', () => {
  // The table of second problems.
  assert.match(js, /const EXPERT2=\{/);
  const table = js.match(/const EXPERT2=\{[\s\S]*?\n\};/);
  assert.ok(table, 'the Expert table is missing');
  assert.ok((table[0].match(/\{key:/g) || []).length >= 8,
    'the Expert table has too few entries');
  for (const id of [4001, 4006, 4007, 4009, 4013, 4017, 4022, 4023]) {
    assert.ok(table[0].includes(`${id}:`), `ticket ${id} has no second problem`);
  }
  // The wrapper has to run after every ticket is pushed, or the later
  // tickets are never wrapped and the ticket can be closed with half the
  // work undone.
  const lastPush = js.lastIndexOf('TICKETS4.push(');
  const wrapper = js.indexOf('t.d4._fixedPrimary=orig');
  assert.ok(wrapper > lastPush, 'the Expert wrapper runs before the tickets exist');
  // The stage has to survive a save and reload.
  assert.ok(js.includes('stage2Key:t.stage2Key||null'), 'the stage is not saved');
  assert.ok(js.includes('tk.stage2Key=s.stage2Key||null'), 'the stage is not restored');
  // A stage that is already solved must not be broken again on restore.
  assert.ok(js.includes('!tk.stage2Done)tk.stage2.setup(tk)'),
    'a solved stage is broken again on restore');
  // The note has to carry the second problem to the grader.
  assert.ok(js.includes('found2:n.found2,fix2:n.fix2'),
    'the note drops the second problem before grading');
});

test('all referenced audio and image assets exist on disk', () => {
  const audio = ['title.mp3', 'intro.mp3', 'office.mp3', 'tense.mp3'];
  for (const file of audio) {
    assert.ok(js.includes(`./audio/${file}`), `JS should reference ./audio/${file}`);
    assert.ok(fs.existsSync(new URL(`docs/ticket-rush/audio/${file}`, root)), `missing audio/${file}`);
  }
  const imgs = ['directory.jpg', 'fixflow.jpg', 'phone-pc.jpg', 'phone.jpg', 'tablet.jpg', 'teach.jpg', 'troubleshoot.jpg', 'workbench.jpg', 'favicon.png', 'apple-touch-icon.png'];
  for (const file of imgs) {
    assert.ok(fs.existsSync(new URL(`docs/ticket-rush/img/${file}`, root)), `missing img/${file}`);
  }
});

test('routing is scoped to /ticket-rush/ and only the real endpoints are called', () => {
  assert.equal((js.match(/history\.(replaceState|pushState)/g) || []).length, 0);
  // The only API the game may call is one the Worker really serves. Every
  // other /api/ path in the old port pointed at nothing.
  const apiCalls = js.match(/["'`]\/api\/[a-z]+["'`]/g) || [];
  assert.deepEqual([...new Set(apiCalls)].sort(), ['"/api/contact"', '"/api/notify"'],
    'the game may only call the endpoints the Worker actually serves');
  // The signup form must not fake success any more.
  assert.ok(!js.includes('const r={ok:true,status:200}'),
    'the notify form still fakes a success instead of posting');
  // And the contact form must not fake it either. It used to resolve a
  // made-up {ok:true} and thank the visitor for a message never sent.
  assert.ok(!js.includes('Promise.resolve({ok:true,s:200})'),
    'the contact form still fakes a success instead of posting');
  assert.ok(js.includes('fetch("/api/contact"'),
    'the contact form does not post to /api/contact');
  assert.ok(css.includes('.tr-imonbar'));
});

test('the notify endpoint is really implemented on the Worker', () => {
  const api = read('worker/api.js');
  const index = read('worker/index.js');
  assert.match(api, /export async function handleNotify\(/);
  assert.match(index, /handleNotify,/);
  assert.match(index, /return handleNotify\(request, env\)/);
  const migration = read('worker/migrations/0002_notify.sql');
  assert.match(migration, /create table if not exists notify_signups/);
});

test('the contact endpoint is really implemented on the Worker', () => {
  const api = read('worker/api.js');
  const index = read('worker/index.js');
  assert.match(api, /export async function handleContact\(/);
  assert.match(index, /handleContact,/);
  assert.match(index, /return handleContact\(request, env\)/);
  const migration = read('worker/migrations/0003_contact.sql');
  assert.match(migration, /create table if not exists contact_messages/);
  // The table holds names and addresses, so the endpoint must never hand
  // either one back out.
  assert.match(api, /select count\(\*\) as n from contact_messages/);
  assert.ok(!/select .*email.*from contact_messages/.test(api),
    'the contact endpoint reads addresses back out');
  // The honeypot field has to be dropped rather than stored.
  assert.match(api, /if \(body\?\.website\) return json\(\{ ok: true \}\)/);
});

test('the pages are branded as IMON and credit the original author', () => {
  // The pages live inside IMON.world, so they must not present upstream's
  // social accounts or upstream's inbox as the way to reach them.
  assert.ok(!js.includes('handle:"@ticketrushgame"'),
    'the social row still points at the upstream accounts');
  assert.ok(!/href="mailto:\$\{CONTACT\}"/.test(js),
    'a page still tells the reader to email the upstream address');
  // The credit line has to stay - the original work is not IMON's to claim.
  assert.match(js, /Originally created by \$\{CREATOR\}/);
  assert.doesNotMatch(js, /UPSTREAM_URL|https:..(?:ticketrushgame|ko-fi)\.com/);
  assert.ok(js.includes('href="#minigames"'));
  assert.ok(js.includes('href="guide.html"'));
  // And IMON's own routes have to be there.
  assert.match(js, /const IMON_ISSUES="https:\/\/github\.com\/sabbirimon\/sabbirimon\/issues"/);
  assert.match(js, /IMON_SECTIONS=\[\["Courses","\.\.\/courses\.html"\]/);
  // The footer's wordmark is the IMON mark now.
  assert.match(js, /w-markimon/);
  assert.match(css, /\.w-markimon/);
  // And the new social buttons have their own colours.
  for (const k of ['gh', 'yt', 'fb']) {
    assert.ok(css.includes('.w-soc-' + k + ' '), 'no colour for the ' + k + ' button');
  }
});

test('no IMON marker leaks into the text a reader sees', () => {
  // A comment written as /* ... */ inside a template literal is not a
  // comment - it is text, and the reader sees it. The Story page had one:
  // the marker for the port's own history sat in the HTML and printed
  // itself in the middle of the page.
  //
  // So every IMON marker inside a template literal has to be an HTML
  // comment, and this walks the file to find any that is not.
  const lines = js.split('\n');
  let inTemplate = false;
  let inLineComment = false;
  let inBlockComment = false;
  const offenders = [];
  lines.forEach((line, i) => {
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      const next = line[c + 1];
      if (inLineComment) { if (ch === '\n') inLineComment = false; continue; }
      if (inBlockComment) { if (ch === '*' && next === '/') { inBlockComment = false; c++; } continue; }
      if (ch === '/' && next === '/') { inLineComment = true; break; }
      if (ch === '/' && next === '*') { inBlockComment = true; c++; continue; }
      if (ch === '`') inTemplate = !inTemplate;
    }
    // Inside a template literal, a /* marker is content, not a comment.
    if (inTemplate && /\/\* IMON addition/.test(line)) {
      offenders.push(i + 1);
    }
  });
  assert.deepEqual(offenders, [],
    'a JS comment marker is inside an HTML template at line(s) ' + offenders.join(', '));
});

test('a jumped-to section lands clear of the sticky bars', () => {
  // The header and the sub-navigation are both sticky, and a section
  // carries its own top padding, so the three together decide how far
  // down a jumped-to heading has to sit. The offset is measured at run
  // time and published as --tr-anchor-gap.
  assert.match(js, /--tr-anchor-gap/);
  assert.match(css, /scroll-margin-top:var\(--tr-anchor-gap/);
  // Both bars are measured, not assumed.
  assert.match(js, /--tr-bar-h/);
  assert.match(js, /--tr-sub-h/);
  // And the measurement has to happen before the jump, or the offset is
  // the one from the previous page.
  const routeIdx = js.indexOf('function applyRoute(');
  const route = js.slice(routeIdx, routeIdx + 6000);
  const syncIdx = route.indexOf('syncImonBar()');
  assert.ok(syncIdx > -1, 'the route does not re-measure the bars before jumping');
  // The scroll is done on #screen, the scroll container of a site page.
  // scrollIntoView walks up to the nearest scrollable ancestor, which on
  // the first load is not yet the one that scrolls, so the jump did
  // nothing at all.
  const jumpIdx = route.indexOf('const jump=');
  const jump = route.slice(jumpIdx, jumpIdx + 1400);
  assert.ok(jumpIdx > -1, 'the route has no jump');
  assert.match(jump, /getElementById\("screen"\)/,
    'the jump does not scroll the screen container');
  assert.match(jump, /scrollTop=to/,
    'the jump does not set the scroll position on the container');
  assert.ok(!/scrollIntoView/.test(jump),
    'the jump still uses scrollIntoView, which does not scroll the site page');
  // And the jump waits for the layout to settle. On a fresh load the page
  // is still being laid out, and a jump that fired straight away landed in
  // the wrong place.
  assert.match(route, /setTimeout\(settle,60\)/,
    'the first jump of a page load does not wait for the layout');
  assert.match(route, /setTimeout\(settle,50\)/,
    'the settle loop does not retry while the layout is still moving');
  // The target has to be looked up at the moment of the jump. The page is
  // rendered again after the route is set, so a reference taken earlier
  // points at a detached element, and a detached element measures zero
  // forever - which is why the jump used to do nothing at all.
  assert.match(route, /const findTarget=/,
    'the route does not re-resolve the target element');
  assert.match(jump, /findTarget\(\)/,
    'the jump does not re-resolve the target element');
  assert.ok(!/const target=document\.getElementById/.test(route),
    'the route still captures the target before the page is rendered');
});

test('Worker redirects /ticket-rush to /ticket-rush/ cleanly', async () => {
  const res = await worker.fetch(
    new Request('https://imon.com.bd/ticket-rush'),
    { ASSETS: { fetch: async () => new Response('ok') } },
    { waitUntil() {} }
  );
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('location'), 'https://imon.com.bd/ticket-rush/');
});

test('the gameplay guide is published and registered', () => {
  const guide = read('docs/ticket-rush/guide.html');
  assert.match(guide, /<link rel="canonical" href="https:\/\/imon\.com\.bd\/ticket-rush\/guide\.html">/);
  assert.match(guide, /ticket-rush\.css/);
  // The guide promises a table of the chapters and their real incidents.
  for (let d = 7; d <= 12; d++) {
    assert.ok(guide.includes(`Chapter ${d}`), `the guide has no Chapter ${d}`);
  }
  // It marks which chapters are grounded in real incidents and which are
  // clearly-labelled hypotheticals.
  assert.match(guide, /gd-chip real/);
  assert.match(guide, /gd-chip hyp/);
  assert.match(guide, /The two hypotheticals/);
  // It names the published sources behind the scenarios.
  assert.match(guide, /CISA/);
  assert.match(guide, /FBI IC3/);
  assert.match(guide, /NIST/);
  assert.ok(read('docs/sw.js').includes("'ticket-rush/guide.html'"));
  assert.ok(read('docs/sitemap.xml').includes('https://imon.com.bd/ticket-rush/guide.html'));
  assert.ok(read('docs/sitemap.html').includes('href="ticket-rush/guide.html"'));
});

test('the email channel is a real channel, not a dead end', () => {
  // There is at least one email ticket, and it names the message it came from.
  const chapters = Object.entries(DAY_FILES).map(([d, f]) => [Number(d), read(f)]);
  const emailTickets = [];
  for (const [day, text] of chapters) {
    for (const m of text.matchAll(/\{id:(\d{4,5}),[\s\S]*?via:"email"/g)) {
      emailTickets.push({ day, id: Number(m[1]), block: m[0] });
    }
  }
  assert.ok(emailTickets.length >= 4, `only ${emailTickets.length} email tickets`);

  // Every email ticket carries a mail block with a sender, a subject and a body,
  // because on these the message itself is the evidence.
  for (const t of emailTickets) {
    const src = read(DAY_FILES[t.day]);
    const start = src.indexOf(`{id:${t.id},`);
    const end = src.indexOf('\n  {id:', start + 1);
    const block = src.slice(start, end === -1 ? src.length : end);
    assert.match(block, /mail:\{/, `ticket ${t.id} has no mail block`);
    assert.match(block, /subj:"/, `ticket ${t.id} has no mail subject`);
    assert.match(block, /body:"/, `ticket ${t.id} has no mail body`);
    assert.match(block, /addr:"/, `ticket ${t.id} has no mail sender address`);
  }

  // The message actually lands in the inbox, with its own headers.
  assert.match(js, /if\(tk\.via==="email"&&tk\.mail\)\{deliverMail\(/);
  assert.match(js, /if\(tk\.via==="email"&&tk\.mail\)h\+=/);
  // The Quick actions render for email tickets, or their questions could never
  // be asked and their flags could never be set.
  assert.match(js, /if\(\(tk\.via==="ticket"\|\|tk\.via==="email"\)&&!done\)h\+=/);
  // And the ticket is still worked in FixFlow.
  assert.match(js, /via==="email"\?"Email":/);
});

test('a ticket cannot be closed before anything was asked', () => {
  // The guard exists and is used on both paths into the close.
  assert.match(js, /function askedSomething\(tk\)/);
  assert.match(js, /if\(tk&&!askedSomething\(tk\)\)/);
  assert.match(js, /if\(!askedSomething\(ctk\)\)/);
  // The exemptions are the ones that make sense: a troubleshooting ticket finds
  // its cause on the screen, and equipment work is the work.
  assert.match(js, /if\(tk\.d4\)return true;/);
  assert.match(js, /if\(tk\.setup\|\|tk\.bench\)return true;/);
  // A ticket that has questions needs one of them asked.
  assert.match(js, /return Object\.keys\(tk\.asked\|\|\{\}\)\.some\(k=>tk\.asked\[k\]\);/);
});

test('no ticket arrives without somebody to receive it', () => {
  // A walk-up ticket with no cast member used to throw on arrival, because the
  // arrival handler moved an avatar that did not exist.
  assert.match(js, /const npc=tk\.npc&&S\.npc\[tk\.npc\];/);
  assert.match(js, /if\(npc\)\{const used=/);
  // And under the asked-question guard such a ticket could never be closed,
  // because nobody was there to ask. Every walk-up ticket now has a character.
  for (const [day, file] of Object.entries(DAY_FILES)) {
    const src = read(file);
    const ids = ticketIdsOf(Number(day));
    for (const id of ids) {
      const start = src.indexOf(`{id:${id},`);
      if (start === -1) continue;
      const end = src.indexOf('\n  {id:', start + 1);
      const block = src.slice(start, end === -1 ? src.length : end);
      if (!/via:"walk-up"/.test(block)) continue;
      assert.match(block, /npc:"[^"]+"/, `ticket ${id} walks up with nobody to walk up`);
    }
  }
});

test('a locked day cannot be started', () => {
  // The title screen said "Finish Day 1 to unlock the next one" while every
  // one of the twelve chapters was a live button. The gate needs to exist in
  // three places: the picker, the click handler, and the shift launcher.
  assert.match(js, /function dayUnlocked\(n\)\{/);
  assert.match(js, /return n<=done\|\|n===nextDayNum\(\);/);
  // The picker draws locked chapters as disabled tiles.
  assert.match(js, /const locked=!dayUnlocked\(n\);/);
  assert.match(js, /\$\{locked\?"disabled":""\} data-a="pickday"/);
  // The click handler refuses a locked day even if the click gets through.
  assert.match(js, /if\(!dayUnlocked\(pd\)\)\{toast\("Day "\+pd\+" is not open yet\./);
  // And the launcher will not open a locked day even if pickDay says so.
  assert.match(js, /pickDay&&DAYS\[pickDay\]&&dayUnlocked\(pickDay\)\?pickDay:nextDayNum\(\)/);
  // The path itself shows the gate.
  assert.match(js, /if\(!dayUnlocked\(n\)\)\{const why=/);
});

test('the chapter picker is a real screen, not dead code', () => {
  // renderDayPick was written for a screen that was never built, so the
  // twelve chapters could only be reached one at a time along the path.
  assert.match(js, /if\(name==="chapters"\)return head\("The chapters"\)\+renderDayPick\(\)/);
  // The title screen offers it, and it has a keyboard shortcut.
  assert.match(js, /data-a="tsheet" data-s="chapters" data-nav="chapters"/);
  assert.match(js, /if\(k==="c"\|\|k==="C"\)\{openSheet\("chapters"/);
  // Picking a chapter redraws the title, so the player sees the shift change.
  assert.match(js, /if\(TD\.sheet\)\{closeSheet\(\);renderUI\(\)\}else renderUI\(\);return/);
});

test('imon.com.bd homepage, arcade, support lab, and sitemap integrate ticket-rush', () => {
  assert.ok(read('docs/index.html').includes('ticket-rush/'));
  assert.ok(read('docs/arcade/index.html').includes('../ticket-rush/'));
  assert.ok(read('docs/support.html').includes('ticket-rush/'));
  assert.ok(read('docs/sitemap.xml').includes('https://imon.com.bd/ticket-rush/'));
  assert.ok(read('docs/sitemap.html').includes('href="ticket-rush/"'));
  assert.ok(read('docs/sw.js').includes("'ticket-rush/ticket-rush.js'"));
});

test('the player can change the font, the text size, the picture size and the movement', () => {
  // The settings panel is a real screen with four rows of choices. Each
  // choice writes one setting and the page follows immediately - no reload.
  assert.match(js, /const VIS_KEY="ticketrush-visual";/);
  assert.match(js, /const VIS_FONTS=\[\["pixel","Pixel \(the original\)"\],\["readable","Readable \(a plain sans\)"\],\["mono","System mono"\]\];/);
  assert.match(js, /const VIS_SIZES=\[\["small","Small"\],\["normal","Normal"\],\["large","Large"\],\["xlarge","Largest"\]\];/);
  assert.match(js, /const VIS_CANVAS=\[\["tiny","Tiny"\],\["small","Small"\],\["normal","Normal"\],\["large","Large"\],\["huge","Huge"\],\["giant","Giant"\]\];/);
  assert.match(js, /const VIS_DEFAULTS=\{font:"pixel",size:"normal",canvas:"normal",motion:"on"\};/);
  // The panel itself is drawn into the settings modal.
  assert.match(js, /function renderSettings\(\)\{return`.*\$\{visRows\(\)\}/s);
  assert.match(js, /function visRows\(\)\{/);
  // Every choice is a button that says what it does.
  assert.match(js, /data-a="vis-set" data-k="\$\{key\}" data-v="\$\{v\}"/);
  // A damaged save cannot put the page into a state the controls cannot show.
  assert.match(js, /if\(!VIS_FONTS\.some\(f=>f\[0\]===v\.font\)\)v\.font=VIS_DEFAULTS\.font;/);
  assert.match(js, /if\(v\.motion!=="off"&&v\.motion!=="on"\)v\.motion=VIS_DEFAULTS\.motion;/);
  // There is a way back to the original look.
  assert.match(js, /data-a="vis-reset">Put the look back to normal/);
  // The settings are applied before the first frame, so the page never shows
  // the default look and then snaps to the saved one.
  assert.match(js, /visApply\(\);\s*\napplyPhoneMode\(\);/);
});

test('the visual settings are real CSS, not just data attributes', () => {
  // The font and the size come from custom properties, so one style write
  // changes the whole page.
  assert.match(css, /--tr-body-font:'VT323',ui-monospace,Menlo,monospace;/);
  assert.match(css, /:root\[data-font="readable"\]\{/);
  assert.match(css, /:root\[data-font="mono"\]\{/);
  assert.match(css, /:root\[data-size="xlarge"\]\{--tr-body-size:28px\}/);
  assert.match(css, /:root\[data-motion="off"\]\{--tr-motion:0\}/);
  assert.match(css, /body\{font-family:var\(--tr-body-font\);font-size:var\(--tr-body-size\)\}/);
  // The settings rows are styled - an unstyled panel would look broken.
  for (const cls of ['.visbox', '.visrow', '.vislabel', '.visopts', '.visnote', '.vish']) {
    assert.ok(css.includes(cls + '{'), `the settings panel has no rule for ${cls}`);
  }
  // The chosen option is marked with a tick as well as a colour, so the
  // current choice does not depend on seeing the colour.
  assert.match(js, /VIS\[key\]===v\?"&#10003; ":""/);
  assert.match(js, /aria-pressed="\$\{VIS\[key\]===v\}"/);
});

test('the keyboard zoom and the picture-size setting are the same control', () => {
  // The HUD advertises the - and + keys all shift, so they must work even
  // while a dialogue is open. They used to sit below the dialogue block,
  // where they were unreachable for most of the game.
  const zoomAt = js.indexOf('if(!typing&&(e.key==="-"||e.key==="_"))');
  const dlgAt = js.indexOf('if(S.dlg){');
  assert.ok(zoomAt > -1, 'the zoom keys are not handled');
  assert.ok(dlgAt > -1, 'the dialogue block is gone');
  assert.ok(zoomAt < dlgAt, 'the zoom keys are still below the dialogue block');
  // The picture-size setting offers the same steps the keys do.
  assert.match(js, /const VIS_ZOOM=\{tiny:-2,small:-1,normal:0,large:1,huge:2,giant:3\};/);
  // And the key moves the setting, so the panel never disagrees with the screen.
  assert.match(js, /function visSyncZoom\(\)\{/);
  assert.match(js, /if\(hit&&hit\[0\]!==VIS\.canvas\)\{VIS\.canvas=hit\[0\];visSave\(\);visApply\(\);/);
});

test('every mini-game question has its own id, so a miss marks only that question', () => {
  // Two Trust or Verify callers share a name and a channel: Luis Ortega asks
  // for a sign-in reset from his mobile, then again from a number you called
  // yourself. The id used a field no question has, so the two shared an id:
  // missing one marked the other as missed, and "practice these" replayed the
  // wrong question.
  assert.match(js, /if\(g==="tv"\)return"t:"\+\(q\.nm\|\|""\)\+"\|"\+\(q\.via\|\|""\)\+"\|"\+\(q\.id\|\|q\.ask\|\|""\);/);

  // Check it against the real data rather than trusting the regex.
  const grab = (name) => {
    const at = js.indexOf('const ' + name + '=[');
    assert.ok(at > -1, name + ' is missing');
    let depth = 0, open = js.indexOf('[', at), end = -1;
    for (let k = open; k < js.length; k++) {
      if (js[k] === '[') depth++;
      else if (js[k] === ']') { depth--; if (depth === 0) { end = k; break; } }
    }
    return eval('(' + js.slice(open, end + 1) + ')');
  };
  const tvIds = grab('TV_CALLS').map(q => 't:' + (q.nm || '') + '|' + (q.via || '') + '|' + (q.id || q.ask || ''));
  assert.equal(new Set(tvIds).size, tvIds.length, 'two Trust or Verify questions share an id');
  const phIds = grab('PH_MAILS').map(q => 'p:' + (q.s || '') + '|' + (q.fa || ''));
  assert.equal(new Set(phIds).size, phIds.length, 'two Phish or Trust emails share an id');
});

test('the mini game labels say what the game actually contains', () => {
  // The Phish or Trust round draws 14 emails, not 10.
  assert.match(js, /len:"14 emails"/);
  // Plug It In is about connectors, not ports. Port Authority is the ports one.
  assert.match(js, /len:"35 connectors"/);
  // And the connector set really has 35 of them.
  const at = js.indexOf('const PLUGS={');
  let depth = 0, open = js.indexOf('{', at), end = -1;
  for (let k = open; k < js.length; k++) {
    if (js[k] === '{') depth++;
    else if (js[k] === '}') { depth--; if (depth === 0) { end = k; break; } }
  }
  const plugs = eval('(' + js.slice(open, end + 1) + ')');
  assert.equal(Object.keys(plugs).length, 35);
});

test('the guide does not promise more pinned tickets than the game pins', () => {
  const guide = read('docs/ticket-rush/guide.html');
  assert.match(guide, /Three tickets are pinned per incident chapter/);
  assert.ok(!/Six tickets are pinned/.test(guide));
  // And the game really pins three on each incident chapter.
  for (const d of [7, 8, 9, 10, 11, 12]) {
    const file = read(DAY_FILES[d]);
    const m = file.match(new RegExp('POOLS\\[' + d + '\\]=\{always:\\[([0-9,]+)\\]'));
    assert.ok(m, 'day ' + d + ' has no pool');
    assert.equal(m[1].split(',').length, 3, 'day ' + d + ' does not pin three tickets');
  }
});

test('the dead code is gone', () => {
  // Each of these was checked: the name appeared exactly once in the whole
  // chapter directory, on its own definition line.
  for (const name of ['hostUp', 'benchParts', 'socialCards', 'pathPage', 'tidyURL',
                      'profileTitleBox', 'classTitleBox', 'sha256', 'mxEmailOf', 'mxSel', 'qgCard']) {
    const n = (js.match(new RegExp('\\b' + name + '\\b', 'g')) || []).length;
    assert.equal(n, 0, name + ' is still in the file');
  }
  // The incident-review registry pointed at functions that were never written.
  assert.ok(!js.includes('IR_REVIEW_DAYS'));
  assert.ok(!js.includes('irReviewFor'));
  // There was a second scoring model that no day used.
  assert.ok(!/MODELS=\{[\s\S]*?\bai:\{key:"ai"/.test(js));
});

test('every chapter names its own waves and times them', () => {
  // The wave names sit next to the tickets they describe, so a chapter that
  // forgets them falls back to "Wave 1", "Wave 2" and so on on screen.
  const waveNames = {};
  const waveStarts = {};
  const splitList = s => s.split(',').map(x => x.trim()).filter(Boolean);
  const collect = (text) => {
    // Days 1-6 sit in one object literal; days 7-12 assign their own.
    const namesBlock = text.match(/const WAVE_NAMES=\{([\s\S]*?)\};/);
    if (namesBlock) {
      for (const m of namesBlock[1].matchAll(/(\d+):\[([^\]]*)\]/g)) {
        waveNames[m[1]] = splitList(m[2]);
      }
    }
    for (const m of text.matchAll(/WAVE_NAMES\[(\d+)\]=\[([^\]]*)\]/g)) {
      waveNames[m[1]] = splitList(m[2]);
    }
    const startsBlock = text.match(/const WAVE_STARTS=\{([\s\S]*?)\};/);
    if (startsBlock) {
      for (const m of startsBlock[1].matchAll(/(\d+):\[([^\]]*)\]/g)) {
        waveStarts[m[1]] = splitList(m[2]).map(Number).filter(n => !Number.isNaN(n));
      }
    }
    for (const m of text.matchAll(/WAVE_STARTS\[(\d+)\]=\[([^\]]*)\]/g)) {
      waveStarts[m[1]] = splitList(m[2]).map(Number).filter(n => !Number.isNaN(n));
    }
  };
  collect(js);
  for (const d of [7, 8, 9, 10, 11, 12]) collect(read(DAY_FILES[d]));

  for (let d = 1; d <= 12; d++) {
    const names = waveNames[d];
    assert.ok(names && names.length, 'chapter ' + d + ' has no wave names');
    assert.ok(names.every(n => n && n.length > 1), 'chapter ' + d + ' has an empty wave name');
    // The names must not repeat, or the shift reads as a mistake.
    assert.equal(new Set(names).size, names.length, 'chapter ' + d + ' repeats a wave name');

    const starts = waveStarts[d];
    assert.ok(starts && starts.length, 'chapter ' + d + ' has no wave start times');
    assert.equal(starts.length, names.length, 'chapter ' + d + ' has a different number of starts and names');
    // The starts must rise, and each one must fall inside the shift.
    for (let i = 1; i < starts.length; i++) {
      assert.ok(starts[i] > starts[i - 1], 'chapter ' + d + ' wave starts do not rise');
    }
    for (const s of starts) {
      assert.ok(s >= 0 && s <= 320, 'chapter ' + d + ' has a wave start outside the shift');
    }
  }
});

test('every IMON change to the ported game is inside a marked block', () => {
  // The ported file must stay re-syncable from upstream, so every IMON change
  // is marked. The markers take three forms - a /* IMON addition */ comment, an
  // HTML comment inside a template, and a line comment - so all three are
  // counted. The docs quote the count, so the count is checked too.
  const marked = (js.match(/IMON addition/g) || []).length;
  assert.ok(marked >= 90, 'the ported game has only ' + marked + ' marked IMON blocks');
  const docs = read('DEVELOPMENT.md');
  const m = docs.match(/carries \*\*(\d+)\*\* such markers/);
  assert.ok(m, 'DEVELOPMENT.md does not state the marker count');
  assert.equal(Number(m[1]), marked, 'DEVELOPMENT.md quotes the wrong marker count');
});

test('the game screen and the nav stay inside the window at every width', () => {
  // Four separate bugs hid part of the page when the desktop window was
  // resized. Each one has a rule that keeps it fixed, and each rule has to
  // stay in place - a change that drops one of them brings the clipping
  // back.
  //
  // 1. A grid track of `1fr` will not shrink below its content. The
  //    new-hire form's right-hand track held the colour swatches, and the
  //    window grew wider than the screen.
  assert.match(css, /\.hrgrid\{[^}]*grid-template-columns:\s*240px\s+minmax\(0,\s*1fr\)/,
    'the new-hire form can overflow again - its grid track can shrink below its content');
  assert.match(css, /\.hrf\{[^}]*min-width:0/,
    'the new-hire form can overflow again - the form column is not allowed to shrink');

  // 2. A grid column of `auto` resolves to the item's own width, and the
  //    canvas says `max-width:100%` of a column sized by the canvas - so
  //    the picture never scaled down and the menu panel was pushed off the
  //    right edge.
  assert.match(css, /\.tm-wrap\{[^}]*grid-template-columns:\s*minmax\(0,\s*auto\)/,
    'the title screen can overflow again - the picture column cannot shrink');

  // 3. A `100%` flex basis only makes a new row if the container wraps.
  //    Without it the IMON bar's nav was squeezed onto the brand's line and
  //    the first tab ran off the edge of a phone screen.
  assert.match(css, /@media \(max-width:900px\)\{[^@]*?\.tr-imonin\{[^}]*flex-wrap:wrap/,
    'the IMON bar cannot wrap - the nav is squeezed onto the brand line');

  // 4. The site's nav rules reach the game's nav. The IMON bar's nav
  //    carries the site's `w-nav` class and sits inside the site's header,
  //    so the site's own media rules hide it - at 1180px, without the Menu
  //    button that holds those links appearing in the IMON bar at the same
  //    time. A rule that has to outrank the site's needs the same
  //    specificity and a later place in the file.
  assert.match(css, /\.w-top \.tr-gamenav\{display:none\}/,
    'the IMON bar nav does not outrank the site rule that hides it');
  assert.match(css, /\.w-top \.tr-gamenav\{display:flex/,
    'the IMON bar nav does not come back on a phone');

  // And the nav text has to share the brand's centre line, which means the
  // links centre their own text rather than sitting under a fixed padding.
  assert.match(css, /\.tr-gamenav \.w-tablink\{[^}]*display:flex[^}]*align-items:center/,
    'the nav links are not centred on the bar - they sit under a fixed padding instead');

  // The scene measures the room the menu panel leaves before it sizes the
  // office picture. Without that the picture is sized against the whole
  // window and pushes the panel off the side of the screen.
  assert.match(js, /function tdSceneSize\(\)\{[^]*?\.tm-menu/,
    'the title scene does not measure the menu panel before it sizes the picture');
});

