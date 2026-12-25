// The console, drawn once for every page that shows it: the target (target.html), the laboratory
// (index.html), the five-second test and the recognition test, each in lab.css's components. Every
// word, row and name here is a fixture, as spin's e2e fixture has it: no installation's data and no
// person's. The screens the recognition test shows name nothing of the product, which it shows
// with the mark and the wordmark taken out; the shooter holds them to that.
import { icon } from './icons/lucide.js';

export const mark = (k) => `<i class="mark ${k}" aria-hidden="true"></i>`;
const kbd = (key) => `<kbd>${key}</kbd>`;
export const btn = (kind, word, key = '', attrs = '') => `<button class="btn ${kind}"${attrs}>${word}${key ? kbd(key) : ''}</button>`;
export const verb = (word, danger) => `<button class="verb${danger ? ' danger' : ''}">${word}</button>`;
export const more = (what, size = 'sm', attrs = '') => `<button class="btn ghost icon ${size}" ${attrs}aria-label="More for ${what}">${icon('ellipsis')}</button>`;
// A menu open under the button that opens it: its verbs in groups, in words alone, and last the one
// that takes something away.
const menu = (what, groups) => `<span class="menu-at">${more(what, '', 'aria-haspopup="menu" aria-expanded="true" ')}<span class="menu-list" role="menu" aria-label="More for ${what}">${groups.map((g) => g.map(([word, danger]) => `<button role="menuitem"${danger ? ' class="danger"' : ''}>${word}</button>`).join('')).join('<hr>')}</span></span>`;
const label = (text, cls = '') => `<span class="rank-label ${cls}">${text}</span>`;
export const badge = (k, word) => `<span class="badge rank-label ${k}">${mark(k)}${word}</span>`;
export const go = (word) => `<a href="#" class="go">${word}${icon('arrow-right')}</a>`;
// A path, which may break after a slash and nowhere else.
const path = (p) => `<span class="path">${p.replaceAll('/', '/<wbr>')}</span>`;
// A section's heading, how many it holds, and on the right what orders it or what adds to it.
const sectionHead = (title, n, note, act) => `<div class="sec-head"><div><h2 class="rank-section">${title}</h2>${n ? label(n) : ''}</div>${act ?? (note ? label(note, 'sec-note') : '')}</div>`;
export const th = (h, cls = '') => `<th class="rank-label ${cls}">${h}</th>`;
export const row2 = (name, why, value = '') => `<div class="row2"><div class="k"><b class="rank-name">${name}</b><span>${why}</span></div><div class="v">${value}</div></div>`;
export const meter = (k, pct) => `<span class="meter ${k}" role="img" aria-label="${pct}% held"><i style="width:${pct}%"></i></span>`;
export const card = ({ k, word, t, title, mono, says, why, foot }) => `<article class="card ${k}">
	<div class="top">${badge(k, word)}<span class="said">${t}</span></div>
	<h3 class="rank-name${mono ? ' mono' : ''}">${title}</h3>${says.startsWith('<dl') ? says : `<p class="${why ? 'why' : ''}">${says}</p>`}
	<div class="foot">${foot}</div></article>`;

// The navigation: the person's work, then the installation's, since this person administers it.
const nav = [
	['Your work', [['Inbox', 'inbox', 8], ['Workspaces', 'monitor'], ['Projects', 'folder-git-2'], ['Teams', 'users']]],
	['Administration', [['Overview', 'activity', 2], ['Runners', 'server'], ['Network', 'globe'], ['Storage', 'database'], ['Metrics', 'chart-no-axes-combined'], ['Runbooks', 'book-open'], ['What happened', 'history'], ['People and access', 'key-round'], ['Installation', 'sliders-horizontal']]],
];
const navLink = (current) => ([name, ic, n]) => `<a href="#"${name === current ? ' aria-current="page"' : ''}>${icon(ic)}${name}${n ? `<span class="n said">${mark('warn')}${n}</span>` : ''}</a>`;
// A screen in its frame: the navigation, the bar and the page. brand is whether the navigation says
// whose console it is: with it off, a block stands where the mark was and another where the
// wordmark was.
export const shell = ({ nav: current, crumb, create = '' }, page, theme, { brand = true } = {}) => `<div class="shell">
	<aside class="side" aria-label="Navigation">
		<div class="brand">${brand ? '<img src="logos/mark-clear-256.png" alt=""><span class="rank-section">Spinbox</span>' : '<i class="no-mark"></i><i class="no-word rank-section"></i>'}</div>
		<button class="search">${icon('search')}<span>Search</span>${kbd('⌘K')}</button>
		${nav.map(([group, items]) => `<nav class="nav" aria-label="${group}">${label(group)}${items.map(navLink(current)).join('')}</nav>`).join('')}
		<div class="foot">
			<nav class="nav" aria-label="You">${navLink(current)(['Settings', 'settings-2'])}</nav>
			<div class="who"><span class="avatar rank-label">EA</span><div><b>E2E Admin</b><span>admin@e2e.test</span></div></div>
		</div>
	</aside>
	<main class="main">
		<header class="bar">
			<button class="btn ghost icon menu" aria-label="Open the navigation">${icon('menu')}</button>
			<div class="crumb">${crumb.slice(0, -1).map((c) => `<span class="desk">${c}</span><span class="desk">${icon('chevron-right')}</span>`).join('')}<b>${crumb.at(-1)}</b></div>
			<div class="acts">${btn('ghost icon', icon(theme === 'dark' ? 'sun' : 'moon'), '', ` data-toggle-theme aria-label="Switch to ${theme === 'dark' ? 'light' : 'dark'} mode"`)}${create}</div>
		</header>
		<div class="content">${page}</div>
	</main>
</div>`;

// A page's head: what it counts over its title, its line, and what it does besides make something.
const pageHead = (eyebrow, title, line, acts = '') => `<header class="head"><div>${label(eyebrow)}<h1 class="rank-title">${title}<span class="cur" aria-hidden="true">_</span></h1><p>${line}</p></div><div class="acts">${acts}</div></header>`;
// A page's views, each [name, count], the one shown in the selected tint.
const tabs = (items, current) => `<nav class="tabs" aria-label="Views">${items.map(([name, n]) => `<a href="#"${name === current ? ' aria-current="page"' : ''}>${name}${n === undefined ? '' : label(n)}</a>`).join('')}</nav>`;

// A page's verdict on the spot: what it is about, the sentence, what explains it, a segment per
// thing the page counts, and the counts beside it, each [state, figure, label]; a figure with no
// state is an amount, in the spot's text. The light it is in follows the eyebrow's state.
const spotLight = { warn: ' light-warning', err: ' light-error' };
export const spot = ({ eyebrow: [ek, et], verdict, ex, signal = [], figs = [], failed }) => `<section class="spot${spotLight[ek] ?? ''}${failed ? ' failed' : ''}" aria-label="Verdict">
	<div class="say"><div class="eyebrow rank-label ${ek === 'warn' ? '' : ek}">${mark(ek)}${et}</div><h2 class="rank-verdict">${verdict}</h2><p>${ex}</p>
	${signal.length ? `<div class="signal" aria-hidden="true">${signal.map((k) => `<i class="${k}"></i>`).join('')}</div>` : ''}</div>
	${figs.length ? `<div class="figs">${figs.map(([k, n, what]) => `<div class="fig ${k}"><b class="rank-figure">${n}</b><span class="rank-label">${k ? mark(k) : ''}${what}</span></div>`).join('')}</div>` : ''}
</section>`;
const skel = (width, height = 'var(--spin-rank-body-lh)', style = '') => `<span class="skel" style="width:${width};height:${height};${style}"></span>`;

// The Inbox's tasks, as lib/inbox.ts groups them and the e2e fixture fills every kind. What needs
// the person is a card; the rest are rows, each with what its agent is doing as task.step and
// last_activity_at say it.
export const needs = [
	{ id: 'migrate', k: 'warn', word: 'Waiting for you', title: 'Migrate invoices to the new ledger', says: 'Asks to run a command before it goes on.', ws: 'payments-ledger', t: '4 min', go: 'Review request', asks: true },
	{ id: 'login', k: 'warn', word: 'Waiting for you', title: 'Fix the login screen', says: 'Asks to run a command. Its workspace is asleep.', ws: 'mobile-app', t: '3 min', go: 'Wake and review', asks: true },
	{ id: 'kernel', k: 'err', word: 'Workspace failed', title: 'Bump the kernel config', says: 'Its machine\'s kernel panicked, which ended the machine.', why: true, ws: 'qboot-73', t: '1 h', go: 'See the failure' },
	{ id: 'keys', k: 'err', word: 'Run failed', title: 'Rotate signing keys', says: 'Its model\'s provider failed: overloaded.', why: true, ws: 'payments-ledger', t: '30 min', go: 'Run again' },
	{ id: 'changelog', k: 'err', word: 'Not sent', title: 'Write the changelog', says: 'It cannot be sent as it is: write it again.', why: true, ws: 'webhooks', t: '40 min', go: 'Edit the task' },
	{ id: 'ranking', k: 'warn', word: 'Quiet', title: 'Train the ranking model', says: 'No activity for 25 min.', ws: 'ranking-model', t: '25 min', go: 'Open its chat' },
	{ id: 'idem', k: 'ok', word: 'Finished', title: 'Add idempotency keys', says: '<span class="link">#1532</span> +182 −47 · checks passing.', ws: 'payments-refunds', t: '12 min', go: 'Open the PR' },
	{ id: 'signer', k: 'idle', word: 'Run stopped', title: 'Drop the legacy signer', says: 'Stopped in <span class="mono">payments-ledger</span>.', ws: 'payments-ledger', t: '20 min', go: 'Open its chat' },
];
export const rest = [
	{ id: 'docs', k: 'warn', icon: 'rocket', word: 'Starting', title: 'Document the buttons', step: 'Placing a workspace', ws: null, t: '1 min', live: true },
	{ id: 'retry', k: 'ok', icon: 'loader', word: 'Working', title: 'Refactor webhook retries', step: `Editing ${path('internal/webhooks/retry.go')}`, ago: '3 s ago', ws: 'webhooks', proj: 'platform', t: '1 min', live: true },
	{ id: 'index', k: 'ok', icon: 'terminal', word: 'Running a command', title: 'Rebuild the index', step: '<span class="mono">task index:rebuild</span>', ago: '41 s ago', ws: 'ranking-model', proj: 'search', t: '4 min', live: true },
	{ id: 'boot', k: 'idle', icon: 'moon', word: 'Asleep', title: 'Profile the boot', step: 'In <span class="mono">vmutils</span>', ws: 'vmutils', t: '1 min' },
];
// lib/inbox.ts folds these two; a click opens them.
const folded = [['Snoozed', 1], ['Done', 1]];
const step = (r) => `${r.step}${r.ago ? ` <span class="said">· ${r.ago}</span>` : ''}`;

export const taskCard = (n, selected) => `<article class="card ${n.k}"${selected ? ' aria-current="true"' : ''}>
	<div class="top">${badge(n.k, n.word)}<span class="said">${n.t}</span></div>
	<h3 class="rank-name">${n.title}</h3><p class="${n.why ? 'why' : ''}">${n.says}</p>
	<div class="foot">${selected && n.asks
		? `<span class="acts">${btn('sm', 'Approve', 'a')}${btn('sm', 'Deny', 'd')}</span>`
		: `${go(n.go)}<span class="said">${n.ws}</span>`}</div>
</article>`;
export const item = (r, selected) => `<div class="item ${r.k}${r.live ? ' live' : ''}"${selected ? ' aria-current="true"' : ''}>
	<span class="tile">${icon(r.icon)}</span>
	<span class="body"><span class="line"><span class="rank-name">${r.title}</span><span class="said">${r.t}</span></span>
	<span class="sub"><b>${r.word}</b> · ${step(r)}</span><span class="said where">${r.ws ?? 'No workspace yet'}</span></span>
</div>`;
const fact = (key, value, act = '') => `<div class="fact"><span>${key}</span><span>${value}</span>${act ? `<a href="#" class="verb">${act}</a>` : '<span></span>'}</div>`;

// The inspector: the selected task, what it asks and what answers it, and its workspace's facts.
function inspector(id) {
	if (id === 'migrate') return `<aside class="panel" aria-label="The selected task">
		<div class="insp-top">${badge('warn', 'Waiting for you')}${btn('ghost sm', 'Open its chat', 'Enter')}</div>
		<div class="insp-task">${label('Task')}<h3 class="rank-section">Migrate invoices to the new ledger</h3><span class="said">payments · payments-ledger · main</span>
			<div class="ask"><div class="lead">${label('It asks to run')}<span class="said">14:06:12</span></div>
<pre class="term"><span class="p">$</span> go run ./cmd/migrate -apply \\
    -from invoices_v1 \\
    -to ledger_entries -batch 500</pre>
			<p class="note">In <span class="mono">/workspace/payments</span>, as the agent. Nothing runs before you answer.</p></div>
			<div class="acts answer">${btn('primary', 'Approve', 'a')}${btn('', 'Deny', 'd')}${btn('ghost', 'Snooze', 'h')}${btn('ghost', 'Done', 'e')}</div></div>
		<div class="facts">${label('Its workspace')}
			${fact('Workspace', '<span class="mono">payments-ledger</span>', 'Open')}
			${fact('Branch', '<span class="mono">main</span>')}
			${fact('Network', '<span class="mono">github, goproxy</span>', 'Change')}
			${fact('Tokens', '12.4K <span class="muted">· 9.0K in · 3.4K out</span>')}
			${fact('Asked', '<span class="mono">14:06</span> <span class="muted">· started 1 h 30 min ago</span>')}</div>
	</aside>`;
	const r = rest.find((x) => x.id === id);
	return `<aside class="panel" aria-label="The selected task">
		<div class="insp-top">${badge(r.k, r.word)}<span class="said">${r.t}</span></div>
		<div class="insp-task">${label('Task')}<h3 class="rank-section">${r.title}</h3><span class="said">${r.proj} · ${r.ws} · main</span>
			<p class="note">${step(r)}</p>
			<div class="acts">${btn('primary', 'Open its chat', 'Enter')}${btn('ghost', 'Snooze', 'h')}${btn('ghost', 'Done', 'e')}</div></div>
		<div class="facts">${label('Its workspace')}
			${fact('Workspace', `<span class="mono">${r.ws}</span>`, 'Open')}
			${fact('Branch', '<span class="mono">agent/webhook-retries</span>')}
			${fact('Network', '<span class="mono">github, goproxy</span>', 'Change')}
			${fact('Tokens', '48.1K <span class="muted">· 41.0K in · 7.1K out</span>')}
			${fact('Started', '<span class="mono">14:09</span> <span class="muted">· 1 min ago</span>')}</div>
	</aside>`;
}

function inbox(state) {
	const loading = state === 'loading';
	const all = [...needs, ...rest];
	const head = pageHead(loading || state === 'error' ? 'Your agents' : 'Your agents / 14 tasks', 'Inbox',
		'Where your agents wait for you, and what they are doing meanwhile.', state === 'error' ? btn('primary', 'Try again') : btn('ghost', 'All tasks'));
	const later = ['idle', 'idle'];
	if (state === 'error') return head + spot({ eyebrow: ['err', 'The Inbox did not load'], verdict: 'The control plane did not answer.', failed: true,
		ex: 'Your tasks are unchanged, and nothing was approved or denied. Spinbox retries on its own when the connection is back.' });
	const verdict = loading
		? `<section class="spot" aria-label="Verdict" aria-busy="true"><div class="say">${skel('30%', 'var(--spin-rank-label-lh)')}${skel('60%', 'var(--spin-rank-verdict-lh)', 'margin:var(--spin-space-md) 0 var(--spin-space-xs)')}${skel('40%')}</div>
			<div class="figs">${`<div class="fig">${skel('40%', 'var(--spin-rank-figure-lh)')}${skel('70%', 'var(--spin-rank-label-lh)')}</div>`.repeat(3)}</div></section>`
		: state === 'clear'
			? spot({ eyebrow: ['ok', 'All clear'], verdict: 'Nothing needs you.', ex: '3 agents are working. The last answer you gave was 4 min ago.',
				signal: [...rest.map((r) => r.k), ...later], figs: [['idle', 0, 'Needs you'], ['ok', 3, 'Working'], ['idle', 3, 'Asleep, later']] })
			: spot({ eyebrow: ['warn', '8 tasks need you'], verdict: 'Two agents wait for an answer. Three runs failed.',
				ex: 'The oldest, <b>Bump the kernel config</b>, failed 1 h ago. 3 are working.',
				signal: [...all.map((r) => r.k), ...later], figs: [['warn', 8, 'Needs you'], ['ok', 3, 'Working'], ['idle', 3, 'Asleep, later']] });
	const selected = state === 'clear' ? 'retry' : 'migrate';
	const cards = loading
		? `<div class="cards" aria-busy="true">${`<div class="card">${skel('50%', 'var(--spin-rank-label-lh)')}${skel('85%', 'var(--spin-rank-name-lh)', 'margin:var(--spin-space-md) 0 var(--spin-space-xs)')}${skel('95%')}${skel('60%', 'var(--spin-rank-body-lh)', 'margin-top:var(--spin-space-2xs)')}</div>`.repeat(4)}</div>`
		: state === 'clear'
			? `<div class="empty"><span class="tile ok">${icon('check')}</span><div><h3 class="rank-name">No question, failure or finished run</h3><p>A task that asks you anything, fails or finishes lands here first. The three working ones are below.</p></div></div>`
			: `<div class="cards">${needs.map((n) => taskCard(n, n.id === selected)).join('')}</div>`;
	const list = loading
		? `<section class="panel" aria-label="Tasks" aria-busy="true">${`<div class="item"><span class="tile idle"></span><span class="body">${skel('45%', 'var(--spin-rank-name-lh)')}${skel('70%', 'var(--spin-rank-body-lh)', 'margin-top:var(--spin-space-3xs)')}</span></div>`.repeat(4)}</section>`
		: `<section class="panel" aria-label="Tasks">
			<div class="tools"><div class="seg" role="group" aria-label="Filter tasks">${[['All', 4], ['Working', 3], ['Asleep', 1]].map(([w, n], i) => `<button aria-pressed="${i === 0}">${w} ${label(n)}</button>`).join('')}</div>${label('4 tasks')}</div>
			${rest.map((r) => item(r, r.id === selected)).join('')}
			${folded.map(([w, n]) => `<button class="fold">${icon('chevron-right')}${w} ${label(n)}</button>`).join('')}
		</section>`;
	const insp = loading
		? `<aside class="panel" aria-label="The selected task" aria-busy="true"><div class="insp-top">${skel('120px', 'var(--spin-rank-label-lh)')}</div><div class="insp-task">${skel('80%', 'var(--spin-rank-section-lh)')}${skel('50%', 'var(--spin-rank-body-lh)', 'margin-top:var(--spin-space-xs)')}</div></aside>`
		: inspector(selected);
	return head + verdict
		+ sectionHead('Needs you', loading ? '' : state === 'clear' ? '0 tasks' : '8 tasks', 'Oldest decision first') + cards
		+ sectionHead('Everything else', loading ? '' : '6 tasks', 'Select a task to inspect') + `<div class="split">${list}${insp}</div>`;
}

// Workspaces, each row as the list reads it, and the last hour GetWorkspaceUsage returns, made the
// same on every load from a seed, as the prototype makes its own.
const series = (seed, base, amp, burst) => {
	let x = seed;
	return Array.from({ length: 60 }, (_, i) => {
		x = (x * 9301 + 49297) % 233280;
		const b = burst && i > burst[0] && i < burst[1] ? burst[2] : 0;
		return Math.max(0.05, base + amp * (x / 233280 - 0.5) + b);
	});
};
export const wss = [
	{ name: 'qboot-73', k: 'err', state: 'Failed', proj: 'platform', run: 'builder', t: '1 h', agent: '<span class="err-t">Its machine\'s kernel panicked, which ended the machine.</span>', acts: btn('sm', 'Start again'),
		needs: { word: 'Failed', says: 'Its machine\'s kernel panicked, which ended the machine.', why: true, where: 'platform · builder' } },
	{ name: 'payments-ledger', k: 'warn', state: 'Agent waiting', proj: 'payments', run: 'builder', t: '4 min', agent: 'Asks you to approve a command', use: { own: 2, max: 4, s: series(7, 0.35, 0.25), mem: [2.1, 4] }, acts: btn('sm', 'Open request'),
		needs: { word: 'Agent waiting', says: 'Asks you to approve a command, for <b>Migrate invoices to the new ledger</b>.', where: 'payments · builder' } },
	{ name: 'mobile-app', k: 'idle held', state: 'Suspended', proj: 'mobile', run: 'builder', t: '2 h 59 min', agent: 'Asleep; asks you to approve a command', acts: btn('sm', 'Resume'),
		needs: { k: 'warn', word: 'Agent waiting', says: 'Asleep, and its agent asks you to approve a command. Resume it to answer.', where: 'mobile · builder' } },
	{ name: 'payments-refunds', k: 'ok', state: 'Running', proj: 'payments', run: 'builder', t: '26 min', agent: 'Finished <span class="muted">· Add idempotency keys to refunds</span>', use: { own: 2, max: 4, s: series(3, 0.2, 0.15), mem: [1.4, 4] }, acts: `${verb('Suspend')}${btn('sm', 'Open in VS Code')}` },
	{ name: 'webhooks', k: 'ok', state: 'Running', proj: 'platform', run: 'builder', t: '1 h 12 min', agent: step(rest[1]), use: { own: 2, max: 4, s: series(11, 1.2, 0.6, [38, 52, 1.4]), mem: [3.3, 4] }, acts: `${verb('Suspend')}${btn('sm', 'Open in VS Code')}` },
	{ name: 'ranking-model', k: 'ok', state: 'Running', proj: 'search', run: 'builder', t: '3 h 4 min', agent: `Running a command ${step(rest[2])}`, use: { own: 4, max: 8, s: series(5, 3.1, 1.2, [20, 60, 2.6]), mem: [13.2, 16] }, acts: `${verb('Suspend')}${btn('sm', 'Open in VS Code')}` },
	{ name: 'vmutils', k: 'idle', state: 'Stopped', proj: '', run: '', t: '2 days', agent: 'Done <span class="muted">· Pin vmutils</span>', acts: btn('sm', 'Start') },
];
const now = (use) => use.s.at(-1).toFixed(1);
let sparks = 0;
function spark({ own, max, s }) {
	const fade = `spark-fade-${sparks++}`;
	const css = getComputedStyle(document.documentElement);
	const [W, H] = ['--spin-usage-width', '--spin-usage-height'].map((v) => parseFloat(css.getPropertyValue(v)));
	const y = (v) => H - (v / max) * H;
	const line = s.map((v, i) => `${i ? 'L' : 'M'}${((i * W) / (s.length - 1)).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
	return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="CPU over the last hour, now ${s.at(-1).toFixed(1)} of ${own} cores${s.some((v) => v > own) ? ', lent more at times' : ''}">
		<defs><linearGradient class="fade" id="${fade}" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset="1"/></linearGradient></defs>
		<rect class="lent" x="0" y="0" width="${W}" height="${y(own)}" rx="2"/><line class="own" x1="0" x2="${W}" y1="${y(own)}" y2="${y(own)}"/>
		<path class="area" fill="url(#${fade})" d="${line} L${W} ${H} L0 ${H} Z"/><path class="line" d="${line}"/><circle class="now" cx="${W}" cy="${y(s.at(-1))}" r="2"/></svg>`;
}
const useCell = (w) => {
	if (!w.use) return '<span class="muted none" aria-label="Not running">—</span>';
	const n = now(w.use);
	return `<div class="use">${spark(w.use)}<span class="said"><span><b>${n}</b>/${w.use.own} cores${n > w.use.own ? ' <span class="link">+lent</span>' : ''}</span><span>${w.use.mem[0]}/${w.use.mem[1]} GB</span></span></div>`;
};
export const wsRow = (w, byProject) => `<tr>
	<td><span class="rank-name mono">${w.name}</span></td>
	<td><span class="st-for"><span class="chip ${w.k}">${mark(w.k)}${w.state}</span><span class="said">${w.t}</span></span></td>
	<td class="wrap span">${w.agent}</td>
	<td class="hour span">${useCell(w)}</td>
	<td class="where wide">${byProject ? '' : `<span>${w.proj || '<span class="muted">Not on a project</span>'}</span>`}<span class="said">${w.run || 'not placed'}</span></td>
	<td><div class="actions">${w.acts}${more(w.name)}</div></td>
</tr>`;

function workspaces(state) {
	const byProject = state === 'project';
	const others = wss.filter((w) => !w.needs);
	const shown = byProject ? wss : others;
	const count = (k) => shown.filter((w) => w.k === k || (k === 'ok' && w.k === 'warn')).length;
	let rows;
	if (byProject) {
		const by = Map.groupBy(wss, (w) => w.proj);
		const keys = [...by.keys()].sort((a, b) => (a === '' ? 1 : b === '' ? -1 : by.get(b).length - by.get(a).length || a.localeCompare(b)));
		rows = keys.map((p) => {
			const ws = by.get(p), need = ws.filter((w) => w.needs).length;
			return `<tr class="group"><td colspan="6" class="rank-label">${p || 'Not on a project'}<span>${ws.length} ${ws.length === 1 ? 'workspace' : 'workspaces'}${need ? ` · ${need} ${need === 1 ? 'needs' : 'need'} you` : ''}</span></td></tr>${ws.map((w) => wsRow(w, true)).join('')}`;
		}).join('');
	} else rows = others.map((w) => wsRow(w, false) + (state === 'stop' && w.name === 'webhooks' ? `<tr class="sub" id="confirm-stop-${w.name}"><td colspan="6">${rowConfirm(stopOf(w))}</td></tr>` : '')).join('');
	const filters = [['All', shown.length], [`${mark('ok')}Running`, count('ok')], [`${mark('idle held')}Suspended`, count('idle held')], [`${mark('idle')}Stopped`, count('idle')], ...(byProject ? [[`${mark('err')}Failed`, count('err')]] : [])];
	return pageHead('Your machines / 7 workspaces in 4 projects', 'Workspaces', 'Each one a virtual machine of its own, and what runs in it.',
		btn('ghost icon', icon('refresh-cw'), '', ' aria-label="Refresh"') + btn('ghost', 'Trash <span class="mono">1</span>'))
		+ spot({ eyebrow: ['warn', '3 workspaces need you'], verdict: '<span class="mono">qboot-73</span> failed. Two agents wait for you.',
			ex: 'The agents in <b class="mono">payments-ledger</b> and <b class="mono">mobile-app</b> ask to run a command; <b class="mono">mobile-app</b> is asleep.',
			signal: wss.map((w) => w.k), figs: [['ok', 4, 'Running'], ['idle', 2, 'At rest'], ['err', 1, 'Failed']] })
		+ sectionHead('Needs you', '3 workspaces', 'The next move is yours')
		+ `<div class="cards">${wss.filter((w) => w.needs).map((w) => card({ k: w.needs.k ?? w.k, word: w.needs.word, t: w.t, title: w.name, mono: true, says: w.needs.says, why: w.needs.why,
			foot: `<span class="said">${w.needs.where}</span><span class="acts">${more(w.name)}${w.acts}</span>` })).join('')}</div>`
		+ sectionHead(byProject ? 'All workspaces' : 'Others', byProject ? '7 in 4 projects' : '4 workspaces', byProject ? 'By project' : 'Running and at rest')
		+ `<section class="panel"><div class="tools"><span class="input">${icon('search')}Name or image${kbd('f')}</span>
			<div><div class="seg" role="group" aria-label="Filter workspaces">${filters.map(([w, n], i) => `<button aria-pressed="${i === 0}">${w} ${label(n)}</button>`).join('')}</div>
			${btn('ghost sm', 'By project', '', ` aria-pressed="${byProject}" data-state="${byProject ? 'list' : 'project'}"`)}</div></div>
			<table class="table"><thead><tr>${['Workspace', 'State, for', 'Agent', 'Last hour', 'Where', ''].map((h) => th(h, h === 'Where' ? 'wide' : '')).join('')}</tr></thead><tbody>${rows}</tbody></table></section>`;
}

// A log of what happened, newest first: its clock time, what it happened to, and what.
export const log = (events) => `<section class="panel"><table class="table log"><tbody>${events.map((e) => `<tr>${e.map((c, i) => i === 0 ? `<td><span class="said">${c}</span></td>`
	: i === e.length - 1 ? `<td class="wrap span">${c}</td>` : `<td><span class="mono">${c}</span></td>`).join('')}</tr>`).join('')}</tbody></table></section>`;

// An action happens where its object is, and a screen never chooses its surface: it says what the
// action is, and one of five components draws it (the operator, 2026-12-05, spin-stack/brand#87).
// Editing in the row and a draft row are rowEditor, a form page is formPage, a confirmation in the
// row is rowConfirm, and help beside its field is disclosure. The console opens no dialog but the
// one that says the session ended.
//
// Every surface that holds a draft draws it from one edit, spin's Edit<T> (spin-stack/spin#2474):
// the object as the server confirmed it, the person's draft of it, and the phase the two are in -
//   idle      no draft: the row says what is saved, and its verb, Edit, opens the editor;
//   editing   a draft, open or closed: closed, the row still says Draft and its verb reads Resume;
//   saving    sent once: its values are held, its button says so, and a second press does nothing;
//   failed    refused: the server's words at each field it names, in its order, the values kept;
//   conflict  the object changed on the server after the draft was taken: the server's value beside
//             the draft's at each field it changed, and Review where Save was, so nothing is
//             overwritten.
// A draft is kept while the person moves inside the console and not across a reload, and several
// may be open, one per object. An edit of a thing not made yet (made) is a draft row, which Discard
// takes away. Its shape: { id, made, phase, open, confirmed, draft, errors: [{ key, at, says }],
// server: { by, at, values } }; values are confirmed under draft.
const values = (e) => ({ ...e.confirmed, ...e.draft });
const and = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);
// What a draft says, in words: the row says it while its editor is open and while it is closed.
const draftSays = (e, kind) => `<span class="draft-says rank-label">${e.made ? `New · not ${kind.made} yet` : 'Draft<span class="open-only"> · not saved</span>'}</span>`;

// A field: its label, its control, what it takes, and, when the server refused it, the server's
// words under the control it names. In a conflict the server's value stands beside the draft's.
function field(e, f) {
	const id = `${e.id}-${f.key}`;
	const v = values(e)[f.key];
	const errors = e.phase === 'failed' ? e.errors.filter((x) => x.key === f.key) : [];
	const first = e.phase === 'failed' && e.errors[0].key === f.key ? e.errors[0].at ?? 0 : -1;
	const server = e.phase === 'conflict' ? e.server.values[f.key] : undefined;
	const theirs = server !== undefined && String(server) !== String(v);
	// While the save is in flight its values are held: what is typed in is readonly, which keeps it
	// readable and in the tab order, and what is picked, which readonly does not hold, is disabled.
	const held = (pick) => (e.phase !== 'saving' ? '' : pick ? ' disabled' : ' readonly');
	const hint = f.hint ? `<p class="hint" id="${id}-hint">${f.hint}</p>` : '';
	const said = errors.map((x) => `<p class="error" id="${id}-error${x.at ? `-${x.at}` : ''}">${mark('err')}<span>${x.says}</span></p>`).join('');
	// What a control says of itself: its hint, and the error at it, which it is then invalid by.
	const aria = (at = 0, pick = false) => {
		const error = errors.find((x) => (x.at ?? 0) === at);
		const by = [f.hint && `${id}-hint`, error && `${id}-error${at ? `-${at}` : ''}`].filter(Boolean).join(' ');
		return `${by ? ` aria-describedby="${by}"` : ''}${error ? ' aria-invalid="true"' : ''}${at === first ? ' autofocus' : ''}${held(pick)}`;
	};
	let control;
	if (f.kind === 'lines') control = `<textarea id="${id}" rows="${Math.max(2, v.length)}"${aria()}>${v.join('\n')}</textarea>`;
	else if (f.kind === 'select') control = `<select id="${id}"${aria(0, true)}>${f.options.map((o) => `<option${o === v ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
	else if (f.kind === 'check') return `<div class="field check"><input type="checkbox" id="${id}"${v ? ' checked' : ''}${aria(0, true)}><div><label for="${id}">${f.label}</label>${hint}</div></div>`;
	else if (f.kind === 'choice') return `<fieldset class="field"${aria(0, true)}><legend>${f.label}</legend>${f.options.map(([o, says]) => `<label class="choice"><input type="radio" name="${id}" value="${o}"${o === v ? ' checked' : ''}><span><b>${o}</b><span>${says}</span></span></label>`).join('')}${hint}</fieldset>`;
	else if (f.kind === 'ports') {
		// A port per row, its protocol beside it, as the policy's rule lists them: 443/tcp, 53/udp, ping.
		const rows = v.map((p, i) => {
			const [n, proto] = p === 'ping' ? ['', 'Ping'] : p.split('/');
			return `<div class="port"><select aria-label="Protocol of port ${i + 1}"${held(true)}>${['TCP', 'UDP', 'Ping'].map((o) => `<option${o.toLowerCase() === (proto ?? 'tcp').toLowerCase() ? ' selected' : ''}>${o}</option>`).join('')}</select>
				<input id="${id}${i ? `-${i}` : ''}" class="mono" aria-label="Port ${i + 1}" value="${n}"${p === 'ping' ? ' placeholder="No port"' : ''}${aria(i)}>${btn('ghost sm', 'Remove', '', ` type="button"${held(true)}`)}</div>`;
		}).join('');
		// Its rows are too wide to halve, so in a conflict theirs is under yours, each named as elsewhere.
		return `<fieldset class="field"><legend>${f.label}</legend>${theirs ? badge('idle', 'Your draft') : ''}<div class="ports">${rows}</div>${said}${theirs ? beside(e, server) : ''}<span><button class="verb" type="button"${held(true)}>Add a port</button></span>${hint}</fieldset>`;
	} else control = `<input id="${id}"${f.mono ? ' class="mono"' : ''} value="${v}"${f.placeholder ? ` placeholder="${f.placeholder}"` : ''}${aria()}>`;
	const label = `<label for="${id}">${f.label}</label>`;
	if (theirs) return `<div class="field">${label}<div class="vs"><div class="yours">${badge('idle', 'Your draft')}${control}${said}</div>${beside(e, server)}</div>${hint}</div>`;
	return `<div class="field">${label}${control}${said}${hint}</div>`;
}
// The server's value of a field, beside the draft's, in a conflict.
const beside = (e, server) => `<div class="theirs">${badge('warn', `Saved at ${e.server.at}`)}<span class="mono-lines">${(Array.isArray(server) ? server : [server]).map((x) => `<span class="mono">${x}</span>`).join('')}</span></div>`;
// A form's rows: a field, or two side by side, which a phone stacks.
const fieldRows = (e, rows) => rows.map((r) => (Array.isArray(r) ? `<div class="pair">${r.map((f) => field(e, f)).join('')}</div>` : field(e, r))).join('');
const fieldsOf = (rows) => rows.flat();
// The server's refusal of more than one field, over them: each field it named, in its order, a link
// to the field. A refusal of one field is said at that field alone.
const errorSummary = (e, rows, notDone) => {
	if (e.phase !== 'failed' || e.errors.length < 2) return '';
	const label = Object.fromEntries(fieldsOf(rows).map((f) => [f.key, f.label]));
	return `<div class="error-summary" role="alert"><b>${mark('err')}Not ${notDone}: ${e.errors.length} fields need a change</b><ul>${e.errors.map((x) => `<li><a href="#${e.id}-${x.key}${x.at ? `-${x.at}` : ''}">${label[x.key]}</a>: ${x.says}</li>`).join('')}</ul></div>`;
};
// What the editor's foot says: what saving does, or, once the server answered, what happened.
const footSays = (e, kind, notDone) => ({
	failed: `Not ${notDone}: the server refused ${e.phase === 'failed' && e.errors.length > 1 ? 'the fields above' : 'the field above'}. Your values are kept.`,
	conflict: `Not saved. Review takes your draft onto what was saved at ${e.server?.at}, and nothing of either is lost.`,
}[e.phase] ?? kind.saves(e));
// The one button that sends: its word for the kind, Saving… while it is sent, and Review in a conflict.
const sendButton = (e, kind) => (e.phase === 'conflict' ? btn('', 'Review', '', ' type="button"')
	: e.phase === 'saving' ? btn('', `${kind.sending(e)}…`, '', ' type="submit" aria-disabled="true"')
		: btn('', kind.send(e), '', ' type="submit"'));

// A row that opens into its editor in place: the object's name stays in sight, the list around it
// stays, and the draft is said in words. A thing not made yet is the same row at the top of its
// list, a draft row; what made it is the page's verb that controls it.
export function rowEditor(e, kind, head) {
	const notDone = e.made ? kind.made : 'saved';
	const rows = kind.fields(e);
	const v = values(e);
	const opener = e.made ? '' : `<button class="verb" aria-expanded="${e.open}" aria-controls="edit-${e.id}">${e.open ? 'Close' : e.phase === 'idle' ? 'Edit' : 'Resume'}</button>`;
	const conflict = e.phase === 'conflict' ? `<div class="conflict-says" role="alert"><b>${mark('warn')}${e.server.by} saved this at ${e.server.at}, after you opened it.</b><span>Their value is beside yours at each field they changed. Nothing was saved, and nothing of theirs was overwritten.</span></div>` : '';
	return `<div class="row-editor${e.made ? ' draft-row' : ''}"${e.made ? ` id="row-${e.id}"` : ''} data-phase="${e.phase}"${e.phase === 'idle' ? '' : ' data-draft data-changed'}>
		<div class="row2"><div class="k"><b class="rank-name${head.mono ? ' mono' : ''}">${head.name}</b><span>${head.sub}</span></div>
			<div class="v">${draftSays(e, kind)}${head.value ?? ''}${opener || head.more ? `<span class="verbs">${opener}${head.more ?? ''}</span>` : ''}</div></div>
		<form class="editor" id="edit-${e.id}" aria-label="${e.made ? `New ${kind.noun}` : `Edit ${head.name}`}"${e.open ? '' : ' hidden'}${e.phase === 'saving' ? ' aria-busy="true"' : ''}>
			${errorSummary(e, rows, notDone)}${conflict}
			<div class="fields">${fieldRows(e, rows)}</div>
			<p class="meaning">${label('What it means')}<span>${kind.meaning(v, e)}</span></p>
			<div class="edit-foot"><p class="says">${footSays(e, kind, notDone)}</p><div class="acts">${btn('ghost', 'Discard', '', ` type="button" data-close${e.phase === 'saving' ? ' disabled' : ''}`)}${sendButton(e, kind)}</div></div>
		</form>
	</div>`;
}

// A form page: a long thing made on a page of its own, with its way back to its list, its sections,
// a summary of what Create makes before Create, and its draft kept while the person moves inside
// the console. Its summary is the page's spot: the one thing a form page has to say is what it
// makes.
export function formPage(e, f) {
	const rows = f.sections.flatMap(([, , , r]) => r);
	return `<div class="form-page">
		<a href="#" class="back">${icon('arrow-left')}${f.back}</a>
		${pageHead(f.eyebrow, f.title, f.line, draftSays(e, f.kind))}
		<div class="with-rail"><form aria-label="${f.title}"${e.phase === 'saving' ? ' aria-busy="true"' : ''}>
			${errorSummary(e, rows, f.kind.made)}
			${f.sections.map(([id, title, intro, r]) => `<section id="${id}">${sectionHead(title)}${intro ? `<p class="intro">${intro}</p>` : ''}<div class="panel"><div class="fields">${fieldRows(e, r)}</div></div></section>`).join('')}
			<section id="summary">${sectionHead('What Create makes')}${spot(f.summary(values(e)))}</section>
			<div class="edit-foot form-foot"><p class="says">${e.phase === 'failed' ? `Nothing was ${f.kind.made}, and your values are kept. ` : ''}${f.kept}</p><div class="acts">${btn('ghost', f.leave, '', ' type="button"')}${e.phase === 'saving' ? btn('primary', `${f.kind.sending(e)}…`, '', ' type="submit" aria-disabled="true"') : btn('primary', f.kind.send(e), '', ' type="submit"')}</div></div>
		</form><nav class="rail" aria-label="On this page">${label('On this page')}${[...f.sections.map(([id, title]) => [id, title]), ['summary', 'What Create makes']]
			.map(([id, name], i) => `<a href="#${id}"${i === 0 ? ' aria-current="location"' : ''}>${name}</a>`).join('')}</nav></div>
	</div>`;
}

// A confirmation in the row it acts on, at the level its action asks:
//   none          reversible: it runs, and its result is said in the row with what undoes it;
//   consequences  it has effects: what it does and what it touches, then Cancel and its verb;
//   typed-name    irreversible and wide - revoke a runner, delete a team, force-delete a
//                 workspace, delete all: its verb waits for the exact name, and the safer thing
//                 (cordon, stop) is named beside it.
// One whose action takes something away says so (takes), and its verb is in the destructive fill;
// any other's is in the accent.
export function rowConfirm(c) {
	if (c.level === 'none') return `<div class="row-confirm" data-level="none" role="status">${mark(c.k)}<span>${c.says}</span>${verb(c.undo)}</div>`;
	const q = `confirm-${c.id}-q`;
	const typed = c.level === 'typed-name';
	const takes = typed || c.takes;
	return `<div class="row-confirm${takes ? ' takes' : ''}" data-level="${c.level}" role="group" aria-labelledby="${q}">
		<div class="asks"><h3 class="rank-section" id="${q}">${c.ask}</h3><p>${c.does}</p>
			${c.touches ? `<dl class="kv">${c.touches.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>` : ''}${c.note ? `<p>${c.note}</p>` : ''}
			${typed ? `<p class="instead">${c.instead}${verb(c.insteadVerb)}</p>
			<div class="field"><label for="confirm-${c.id}-name">Type <span class="mono">${c.name}</span> to confirm</label><input id="confirm-${c.id}-name" class="mono" data-name="${c.name}" autocomplete="off" spellcheck="false"></div>` : ''}</div>
		<div class="acts">${btn('', 'Cancel', '', ' type="button" data-close')}${btn(takes ? 'danger' : 'primary', c.verb, '', ` type="button" data-confirm${typed ? ' disabled' : ''}`)}</div>
	</div>`;
}

// Help beside the control it explains, opened by a verb beside it: what it says opens under the
// control, and the query and what it found stay where they are.
export const disclosure = (id, title, body) => `<section class="disclosure" id="${id}" aria-label="${title}">${body}</section>`;

// What changes from one surface to another of the same object: a policy's fields, what its draft
// means and what saving it does; a port's.
const kinds = {
	policy: {
		noun: 'policy', made: 'created',
		fields: (e) => [...(e.made ? [{ key: 'name', label: 'Name', mono: true, hint: 'What a workspace names it by: letters, digits, - and _, up to 32.' }] : []),
			[{ key: 'dest', label: 'Destinations', kind: 'lines', hint: 'One per line: a domain name, exact or starting with *., an IPv4 address or a prefix. With none, the ports at every address.' },
				{ key: 'ports', label: 'Ports', kind: 'ports', hint: 'A port or a range, such as 8000-8100. With none, every port at the destinations.' }]],
		meaning: (v, e) => `A workspace under <span class="mono">${v.name ?? e.id}</span> reaches ${reach(v)}, and nothing else.`,
		saves: (e) => `${e.made ? 'Create' : 'Save'} makes revision 9 of the fleet's policies: each runner takes it on its next heartbeat.`,
		send: (e) => (e.made ? 'Create' : 'Save'),
		sending: (e) => (e.made ? 'Creating' : 'Saving'),
	},
	port: {
		noun: 'port', made: 'published',
		fields: (e) => (e.made
			? [[{ key: 'port', label: 'Port', mono: true, hint: '1 to 65535. Port 22 is published already, for SSH.' }, { key: 'note', label: 'Note', hint: 'What it serves, for whoever reads the list.' }],
				{ key: 'https', label: 'Backend uses HTTPS', kind: 'check', hint: 'The proxy speaks TLS to the port without checking its certificate.' }]
			: [{ key: 'access', label: 'Who reaches it', kind: 'choice', options: [['Private', 'Its owner alone, logged in'], ['Shared', 'Its owner and the people they share it with'], ['Public', 'Anyone with its address, logged in or not']] }]),
		meaning: (v) => `<span class="path">https://${v.port}-payments-refunds.e2e.test</span>, reached by ${v.access === 'Public' ? 'anyone with its address, logged in or not' : 'you alone, logged in'}.`,
		saves: (e) => (e.made ? 'Publish gives it this address. Only you reach it until you change who does.' : 'Save changes who reaches it at once, and the audit log records it.'),
		send: (e) => (e.made ? 'Publish' : 'Save'),
		sending: (e) => (e.made ? 'Publishing' : 'Saving'),
	},
	project: { made: 'created', send: () => 'Create project', sending: () => 'Creating' },
};
// What a policy lets a workspace reach: its destinations on its ports.
const reach = ({ dest, ports }) => `${dest.length ? and(dest.map((d) => `<span class="mono">${d}</span>`)) : 'every address'}, on ${ports.length ? and(ports.map((p) => `<span class="mono">${p}</span>`)) : 'every port'}`;

// What a stop asks, in a workspace's row and under its page's head: it takes what its processes hold.
const stopOf = (w) => ({ id: `stop-${w.name}`, level: 'consequences', takes: true, verb: 'Stop', ask: `Stop <span class="mono">${w.name}</span>?`,
	does: 'Stop asks its machine to shut down, and a start boots its disk again. To keep its processes as they are, suspend it instead: Resume picks up where it was.',
	touches: [['Gone', 'Its running processes, and what they have not written to its disk'], ['Kept', 'Its disk, its snapshots and its name']] });

// payments-refunds, one workspace: what wants the person, where it runs, what it holds, its agent and
// what happened to it. Running, with the confirmation a stop asks open under its head, or at rest:
// suspended with its memory or stopped with its disk, each saying which and drawing no use.
function workspace(state) {
	const w = wss.find((x) => x.name === 'payments-refunds');
	const rest = state === 'suspended' || state === 'stopped';
	return pageHead('Workspace / payments', 'payments-refunds', `On <span class="mono">builder</span>, with 2 cores and 4 GB of its own. ${state === 'suspended' ? 'Suspended for 2 min' : state === 'stopped' ? 'Stopped for 2 min' : 'Running for 26 min'}.`,
		(rest ? btn('primary', state === 'suspended' ? 'Resume' : 'Start') : btn('', 'Suspend') + btn('primary', 'Open in VS Code')) + (state === 'menu' ? menu('payments-refunds', [[['Open a terminal'], ['Share'], ['Publish a port'], ['Take a snapshot']], [['Clone'], ['Move'], ['Stop']], [['Delete', true]]]) : more('payments-refunds', '')))
		+ (state === 'stop' ? rowConfirm(stopOf(w)) : '')
		+ tabs([['Overview'], ['Terminal'], ['Logs'], ['History'], ['Settings']], 'Overview')
		+ (state === 'suspended' ? spot({ eyebrow: ['idle held', 'Suspended'], verdict: 'Suspended with its memory. Resume picks up where it was.',
			ex: 'You suspended it at 14:12. Its processes, its terminal and its agent are as they were, and two things still want you. Checked at 14:14:02.', figs: [['', 6.1, 'Of 20 GB disk']] })
		: state === 'stopped' ? spot({ eyebrow: ['idle', 'Stopped'], verdict: 'Stopped. Its disk is kept, and Start boots it again.',
			ex: 'You stopped it at 14:12. Its processes ended, and what they wrote to its disk is there. Two things still want you. Checked at 14:14:02.', figs: [['', 6.1, 'Of 20 GB disk']] })
		: spot({ eyebrow: ['warn', '2 things want you'], verdict: 'Running, and two things want you. Neither stops it.',
			ex: '<b class="mono">registry.npmjs.org</b> was refused in the last hour, and its agent finished <b>Add idempotency keys to refunds</b>. Checked at 14:10:02.',
			figs: [['', now(w.use), 'Of 2 cores'], ['', w.use.mem[0], 'Of 4 GB'], ['', 6.1, 'Of 20 GB disk']] }))
		+ sectionHead('Needs you', '2 things', rest ? '' : 'Neither stops it')
		+ `<div class="cards">${card({ k: 'warn', word: 'Refused', t: '11 min', title: 'registry.npmjs.org', mono: true, says: 'Its network allows github and goproxy, and neither reaches npm.',
			foot: `<span class="said">github, goproxy</span><span class="acts">${btn('sm', 'Allow npm')}</span>` })}${card({ k: 'ok', word: 'Finished', t: '12 min', title: 'Add idempotency keys to refunds',
			says: '<span class="link">#1532</span> +182 −47, checks passing, waiting for your review.', foot: `${go('Open #1532')}<span class="said">agent/refund-keys</span>` })}</div>`
		+ `<div class="cols"><div>
			${sectionHead('Where it runs')}<section class="panel">
				${row2('Runner', 'Its host, of the class default: an <span class="mono">m7i.4xlarge</span> in <span class="mono">us-east-1a</span>', `<span class="said">builder</span>${verb('Open')}`)}
				${row2('Network', 'What it may reach; everything else is refused', `<span class="said">github, goproxy</span>${verb('Change')}`)}
				${rest ? '' : row2('From your computer', 'A shell in it, from your terminal', `<span class="said">spin ssh payments-refunds</span>${verb('Copy')}`)}
			</section>
			${sectionHead('Ports', '1 port', '', btn('sm', 'Publish a port', '', ' aria-expanded="true" aria-controls="row-port-3000" data-make'))}<section class="panel">
				${rowEditor({ id: 'port-3000', made: true, phase: 'editing', open: true, draft: { port: 3000, note: 'Development server', https: false } }, kinds.port, { name: 'Port 3000', sub: 'Development server' })}
				${rowEditor({ id: 'port-8080', phase: 'idle', open: false, confirmed: { port: 8080, access: 'Private' } }, kinds.port, { name: 'Port 8080', sub: 'API · reached by you alone, logged in',
					value: '<span class="said">8080-payments-refunds</span>', more: more('port 8080') })}
			</section>
			${sectionHead('Resources')}<section class="panel">
				${row2('CPU', 'Holds 2 cores, and may borrow up to 4', `${rest ? '' : `<span class="use">${spark(w.use)}<span class="said"><span><b>${now(w.use)}</b>/2 cores</span></span></span>`}${verb('Resize')}`)}
				${row2('Memory', 'Holds 4 GB; what it does not use stays its own', rest ? '' : `<span class="use ok">${meter('ok', 35)}<span class="said"><span><b>${w.use.mem[0]}</b>/4 GB</span></span></span>`)}
				${row2('Disk', 'Volume <span class="mono">3f9a2c1e</span>, published 2 min ago', `<span class="use ok">${meter('ok', 31)}<span class="said"><span><b>6.1</b>/20 GB</span></span></span>`)}
			</section>
		</div><div>
			${sectionHead('Its agent')}<section class="panel">
				${row2('Add idempotency keys to refunds', `<span class="st ok">${mark('ok')}Finished 12 min ago</span>`, verb('Open its chat'))}
				${row2('Branch', 'The head of <span class="link">#1532</span>', '<span class="said">agent/refund-keys</span>')}
			</section>
			${sectionHead('What happened', rest ? '7 events' : '6 events', '', go('All of it'))}
			${log([...(state === 'suspended' ? [['14:12', 'Suspended by you, with its memory']] : state === 'stopped' ? [['14:12', 'Stopped by you: its disk is kept']] : []), ['14:03', '<span class="warn-t">Refused <span class="mono">registry.npmjs.org</span></span>'], ['13:58', 'Its agent finished and opened <span class="link">#1532</span>'], ['13:44', 'Started'],
				['13:43', 'Resumed from a snapshot\'s memory'], ['13:20', 'Suspended after nobody used it'], ['11:36', 'Made on <span class="mono">builder</span>']])}
		</div></div>`;
}

// Settings: who the person is here, and every key that logs in as them.
function settings(state) {
	const key = (name, why, act) => row2(name, why, verb(act, true));
	const section = (id, title, n, intro, add, rows) => `<section id="${id}">${sectionHead(title, n, '', add ? btn('sm', add) : undefined)}${intro ? `<p class="intro">${intro}</p>` : ''}<div class="panel">${rows.join('')}</div></section>`;
	return pageHead('Your account', 'Settings', 'Who you are here, and every key that logs in as you.')
		+ spot({ eyebrow: ['warn', '1 key runs out today'], verdict: 'One API key runs out today.',
			ex: '<b>session into payments-refunds</b> stops working at 18:40. Every other key holds.',
			signal: ['ok', 'ok', 'ok', 'warn', 'ok'], figs: [['', 2, 'SSH keys'], ['', 1, 'Passkey'], ['', 2, 'API keys']] })
		+ sectionHead('Needs you', '1 key', 'Runs out today')
		+ `<div class="cards">${card({ k: 'warn', word: 'Runs out today', t: '18:40', title: 'session into payments-refunds',
			says: 'An API key with workspace:read and 5 more. Whatever logs in with it stops at 18:40.', foot: `${go('Make one to replace it')}<span class="said">sk_uV1odjP1</span>` })}</div>`
		+ `<div class="with-rail"><div>
			${section('profile', 'Profile', '', '', '', [
				row2('Name', 'From your identity provider, which is where it is changed', 'E2E Admin'),
				row2('Email', 'Where this installation writes to you', 'admin@e2e.test'),
				row2('ID', 'What the API and the audit log call you', `<span class="said">e2e00000-0000-7000-8000-000000000001</span>${verb('Copy')}`)])}
			${section('ssh', 'SSH keys', '2 keys', 'Each logs in as you, to every workspace you own or are a guest of.', 'Add key', [
				key('e2e user', '<span class="mono">SHA256:0jd+/Rd+AVMF</span> · added Dec 1 · never runs out', 'Delete'),
				key('Browser terminal', '<span class="mono">SHA256:Xq3nT8vbKc2L</span> · added today · runs out in 11 h', 'Delete')])}
			${section('passkeys', 'Passkeys', '1 passkey', 'A passkey proves it is you before an SSH key, another passkey or a guest is added.', 'Add a passkey', [
				key('e2e', 'Platform authenticator · added Dec 1 · used today', 'Delete')])}
			${section('api', 'API keys', '2 keys', 'A key logs a script, a CI job or an agent in as you, with only the scopes it names. <span class="mono">spin login --token-stdin</span> reads one.', 'Make a key', [
				key('session into payments-refunds', '<span class="mono">sk_uV1odjP1</span> · workspace:read and 5 more · <span class="warn-t">runs out today at 18:40</span>', 'Revoke'),
				row2('ci deploy', '<span class="mono">sk_9fQm2Lx7</span> · workspace:read, project:read · runs out Mar 1, 2027', `<button class="verb danger" aria-expanded="${state === 'revoke'}" aria-controls="confirm-ci-deploy">Revoke</button>`)
					+ `<div class="opened" id="confirm-ci-deploy"${state === 'revoke' ? '' : ' hidden'}>${rowConfirm({ id: 'ci-deploy', level: 'consequences', takes: true, verb: 'Revoke', ask: 'Revoke ci deploy?', does: 'Whatever logs in with it stops at its next call, and nothing brings it back.' })}</div>`])}
		</div><nav class="rail" aria-label="On this page">${label('On this page')}${[['profile', 'Profile'], ['ssh', 'SSH keys'], ['passkeys', 'Passkeys'], ['api', 'API keys']]
			.map(([id, name], i) => `<a href="#${id}"${i === 0 ? ' aria-current="location"' : ''}>${name}</a>`).join('')}</nav></div>`;
}

// The Overview: whether workspaces start, what stops them, worst first, and each part of the fleet.
function overview() {
	const problem = (k, word, t, name, cause, impact, evidence, acts) => card({ k, word, t, title: name, mono: true,
		says: `<dl class="kv"><dt>Cause</dt><dd>${cause}</dd><dt>Impact</dt><dd>${impact}</dd><dt>Evidence</dt><dd class="links">${evidence.map((e) => `<a href="#">${e}</a>`).join('')}</dd></dl>`,
		foot: `<span class="acts">${acts}</span>` });
	const check = (name, k, word, detail, act) => `<tr><td><span class="rank-name">${name}</span></td><td><span class="chip ${k}">${mark(k)}${word}</span></td><td class="wrap span">${detail}</td><td><div class="actions">${act ? verb(act) : ''}</div></td></tr>`;
	return pageHead('Administration / 3 runners, 7 workspaces', 'Overview', 'What the installation is doing, worst first. Checked 4 s ago.', btn('ghost icon', icon('refresh-cw'), '', ' aria-label="Check again"'))
		+ spot({ eyebrow: ['warn', '2 problems'], verdict: 'Workspaces start, but only on <span class="mono">builder</span>, which is degraded.',
			ex: 'Two runners are not connected, so <b class="mono">builder</b> takes all the work, with 4 GB free: a 16 GB workspace no longer fits.',
			signal: ['warn', 'warn', 'ok', 'ok', 'ok'], figs: [['warn', 1, 'Degraded'], ['err', 2, 'Not connected'], ['warn', 4, 'GB free']] })
		+ sectionHead('Needs you', '2 problems', 'Worst first')
		+ `<div class="cards">${problem('warn', 'Degraded', '14 s', 'builder',
			'“Clock kept in time” fails: its clock may be 690.5 ms off its time source, more than 100 ms, and what runs on it may not run as it should.',
			'4 running and 1 at rest with its disk only there: <span class="mono">payments-ledger</span>, <span class="mono">payments-refunds</span>, <span class="mono">webhooks</span>, <span class="mono">ranking-model</span>, <span class="mono">mobile-app</span>.',
			['Its page', 'Its logs', 'Its traces', 'Runbook: Get a root shell on a runner'], btn('sm', 'Cordon or drain') + btn('sm', 'Ask for a root shell'))}${problem('err', 'Not connected', '6 min', 'e2e-host-a.local, e2e-host-b.local',
			'Their command streams are down: they can be told nothing, so nothing on them starts or stops while they are away.',
			'No workspace is on them, and <span class="mono">builder</span> is the only runner taking work: 10 of 16 cores and 28 of 32 GB are held.',
			['Their pages', 'Their logs', 'Runbook: A host stopped reporting'], btn('sm', 'Cordon both'))}</div>`
		+ sectionHead('The fleet', '5 checks', 'As the runners report it')
		+ `<section class="panel"><table class="table"><thead><tr>${['Check', 'State', 'What it is', ''].map((h) => th(h)).join('')}</tr></thead><tbody>
			${check('Runners', 'warn', '1 degraded, 2 not connected', '1 takes work: <span class="mono">builder</span>, degraded. None is healthy.', 'See runners')}
			${check('Capacity', 'warn', 'Little room, on one runner', `<span class="use warn">${meter('warn', 88)}<span>28 of 32 GB and 10 of 16 cores held. 4 GB free, so a 16 GB workspace no longer fits.</span></span>`)}
			${check('Workspaces', 'ok', 'None waiting for a runner', '4 running, 2 stopped, 1 failed', 'See workspaces')}
			${check('Runner versions', 'ok', 'All on one release', '<span class="mono">v20261125.01</span>')}
			${check('Services', 'ok', 'Fine', '<span class="muted">Database, log store, jobs, config file</span>')}
		</tbody></table></section>`;
}

// Runners: the hosts workspaces run on, what each holds, and what changed on them.
function runners() {
	const all = [
		{ name: 'builder', k: 'warn', state: 'Degraded', why: '“Clock kept in time” fails', t: '14 s', pct: 88, held: ['10/16 cores', '28/32 GB'], n: 5, heard: '10 s', act: 'Drain' },
		// Revoking it is irreversible and wide, so its verb waits for its name; cordoning the other,
		// which Activate takes back, ran at once and says so in its row.
		{ name: 'e2e-host-a.local', k: 'err', state: 'Not connected', why: 'Its command stream closed', t: '6 min', pct: 0, held: ['0/16 cores', '0/32 GB'], n: 0, heard: '6 min 46 s', act: 'Cordon',
			confirm: { id: 'e2e-host-a', level: 'typed-name', name: 'e2e-host-a.local', verb: 'Revoke', ask: 'Revoke <span class="mono">e2e-host-a.local</span>?',
				does: 'Revoke it when this machine should never connect again: it is being replaced, or it may be compromised. Its credentials are deleted and it is cut off for good. Activate does not undo this, and its capacity comes back only with a new machine.',
				touches: [['Workspaces', 'None: no workspace is on it, and no disk is only here'], ['Capacity', '16 cores and 32 GB, for good']],
				instead: 'To stop it taking new workspaces for a while, cordon it: Activate takes that back.', insteadVerb: 'Cordon instead', note: 'This cannot be undone.' } },
		{ name: 'e2e-host-b.local', k: 'err', state: 'Not connected', why: 'Its command stream closed', t: '6 min', pct: 0, held: ['0/16 cores', '0/32 GB'], n: 0, heard: '6 min 46 s',
			result: { level: 'none', k: 'ok', says: 'Cordoned at 14:31: it takes no new workspace, and reads Draining until Activate takes it back.', undo: 'Activate' } },
	];
	const on = [['ok', 'payments-ledger', '2 cores · 4 GB'], ['ok', 'payments-refunds', '2 cores · 4 GB'], ['ok', 'webhooks', '2 cores · 4 GB'], ['ok', 'ranking-model', '4 cores · 16 GB'], ['idle', 'mobile-app', 'its disk, at rest']];
	const row = (r) => `<tr><td class="wrap"><span class="rank-name mono">${r.name}</span> <span class="said">default</span><span class="why">${r.why}</span></td>
		<td><span class="st-for"><span class="chip ${r.k}">${mark(r.k)}${r.state}</span><span class="said">${r.t}</span></span></td>
		<td class="span"><span class="use ${r.k === 'warn' ? 'warn' : 'ok'}">${meter(r.k === 'warn' ? 'warn' : 'ok', r.pct)}<span class="said">${r.held.map((h) => `<span>${h}</span>`).join('')}</span></span></td>
		<td class="num desk">${r.n}</td><td class="desk wide"><span class="said">v20261125.01</span></td><td class="desk"><span class="said">${r.heard}</span></td>
		<td><div class="actions">${r.act ? btn('sm', r.act) : ''}${r.confirm ? `<button class="verb danger" aria-expanded="true" aria-controls="confirm-${r.confirm.id}">${r.confirm.verb}</button>` : ''}${more(r.name)}</div></td></tr>`
		+ (r.n ? `<tr class="sub"><td colspan="7"><div class="on">${label('On it')}${on.map(([k, name, held]) => `<span class="${k}">${mark(k)}<span class="mono">${name}</span><span class="said">${held}</span></span>`).join('')}</div></td></tr>` : '')
		+ (r.confirm ? `<tr class="sub" id="confirm-${r.confirm.id}"><td colspan="7">${rowConfirm(r.confirm)}</td></tr>` : '')
		+ (r.result ? `<tr class="sub"><td colspan="7">${rowConfirm(r.result)}</td></tr>` : '');
	return pageHead('Administration / 3 runners', 'Runners', 'The hosts workspaces run on, and what each holds.', btn('ghost icon', icon('refresh-cw'), '', ' aria-label="Refresh"'))
		+ tabs([['Runners', 3], ['Registration tokens', 0], ['Versions']], 'Runners')
		+ spot({ eyebrow: ['warn', '3 runners need you'], verdict: 'Only <span class="mono">builder</span> takes work, and it is degraded.',
			ex: 'The other two are not connected, and <b class="mono">e2e-host-b.local</b> is cordoned. <b class="mono">builder</b> holds 10 of 16 cores and 28 of 32 GB: 4 GB free.',
			signal: all.map((r) => r.k), figs: [['warn', 1, 'Degraded'], ['err', 2, 'Not connected'], ['', 5, 'Workspaces']] })
		+ sectionHead('Needs you', '3 runners', 'Worst first')
		+ `<div class="cards">${card({ k: 'warn', word: 'Degraded', t: '14 s', title: 'builder', mono: true, says: '“Clock kept in time” fails: its clock may be 690.5 ms off its time source. It is the only runner taking work.',
			foot: `<span class="said">5 workspaces</span><span class="acts">${more('builder')}${btn('sm', 'Drain')}</span>` })}${card({ k: 'err', word: 'Not connected', t: '6 min', title: 'e2e-host-a.local, e2e-host-b.local', mono: true,
			says: 'Their command streams closed at 14:16, so they can be told nothing. No workspace is on them, and <span class="mono">e2e-host-b.local</span> is cordoned.', foot: `<span class="said">0 workspaces</span><span class="acts">${btn('sm', 'Cordon the other')}</span>` })}</div>`
		+ sectionHead('All runners', '3 runners', 'Worst first')
		+ `<section class="panel"><table class="table"><thead><tr>${th('Runner')}${th('State, for')}${th('Held')}${th('Workspaces', 'num')}${th('Version', 'wide')}${th('Heard from')}${th('')}</tr></thead><tbody>${all.map(row).join('')}</tbody></table></section>`
		+ sectionHead('What changed', '5 events', '', go('What happened'))
		+ log([['14:31:02', 'e2e-host-b.local', 'Cordoned by <span class="mono">admin@e2e.test</span>: it takes no new workspace'],
			['14:22:51', 'builder', '<span class="warn-t">“Clock kept in time” started failing</span>: 690.5 ms off its time source'],
			['14:16:05', 'e2e-host-b.local', 'Stopped reporting: its command stream closed'],
			['14:16:04', 'e2e-host-a.local', 'Stopped reporting: its command stream closed'],
			['09:12:40', 'builder', 'Registered on release <span class="mono">v20261125.01</span>']]);
}

// Network: the fleet's policies, each a row whose editor opens in it, and a new one at the top of the
// list. The control plane declares them at revision 8. A policy is applied once every runner that
// reports runs the revision it last changed in: builder runs 7 until its next heartbeat, and the two
// runners not connected report nothing. Its views are the phases of the edit of github; the other
// rows hold what the default shows, a draft row, a draft closed, and a policy saved and not
// applied yet beside ones applied.
const fleet = { declared: 8, runs: 7 };
const github = {
	draft: { dest: ['github.com', '*.githubusercontent.com', '140.82.112.0/20'], ports: ['443/tcp', '22/tcp'] },
	failed: { dest: ['github.com', '*.githubusercontent.com', '140.82.112.0/33'], ports: ['443/tcp', '65536/tcp'] },
	errors: [{ key: 'dest', says: 'It allows “140.82.112.0/33”, which is not a CIDR such as 10.0.0.0/8.' }, { key: 'ports', at: 1, says: 'The port “65536” is not a number from 1 to 65535.' }],
	server: { by: 'ops@e2e.test', at: '14:29', values: { dest: ['github.com', '*.githubusercontent.com', 'ghcr.io'], ports: ['443/tcp'] } },
};
function network(state) {
	const phase = state === 'open' ? 'editing' : state;
	const policies = [
		{ id: 'diagnostics', since: 3, confirmed: { dest: ['1.1.1.1/32'], ports: ['53/udp', 'ping'] }, under: 'No workspace runs under it' },
		{ id: 'github', since: 5, confirmed: { dest: ['github.com', '*.githubusercontent.com'], ports: ['443/tcp'] }, under: 'The default · 4 workspaces',
			edit: { phase, open: true, draft: phase === 'failed' ? github.failed : github.draft, errors: github.errors, server: github.server } },
		{ id: 'goproxy', since: 8, confirmed: { dest: ['proxy.golang.org', 'sum.golang.org'], ports: ['443/tcp'] }, under: 'Saved 4 s ago · 3 workspaces' },
		{ id: 'web', since: 2, confirmed: { dest: [], ports: ['80/tcp', '443/tcp'] }, under: '1 workspace', edit: { phase: 'editing', open: false, draft: { ports: ['443/tcp'] } } },
	];
	const applied = (p) => (p.since <= fleet.runs
		? `<span class="chip ok">${mark('ok')}Applied</span><span class="said">revision ${p.since}</span>`
		: `<span class="chip warn">${mark('warn')}Not applied yet</span><span class="said">revision ${p.since}, builder on ${fleet.runs}</span>`);
	const rule = ({ dest, ports }) => `<span class="mono">${ports.join(', ')}</span> ${dest.length ? `to ${dest.map((d) => `<span class="mono">${d}</span>`).join(', ')}` : 'at every address'}`;
	const row = (p) => rowEditor({ id: p.id, phase: 'idle', open: false, confirmed: p.confirmed, ...p.edit }, kinds.policy,
		{ name: p.id, mono: true, sub: `${rule(p.confirmed)} · ${p.under}`, value: applied(p), more: more(p.id) });
	const npm = rowEditor({ id: 'npm', made: true, phase: 'editing', open: true, draft: { name: 'npm', dest: ['registry.npmjs.org'], ports: ['443/tcp'] } }, kinds.policy,
		{ name: 'npm', mono: true, sub: 'Asked for by payments-refunds, refused at 14:03' });
	const offline = row2('<span class="mono">offline</span>', 'Reaches nothing past the workspace’s own namespace. Every runner has it, and it cannot be changed.', '<span class="said">every runner</span>');
	return pageHead('Administration / 5 policies', 'Network', 'What a workspace may reach. A workspace’s policies add up, and everything else is refused.')
		+ spot({ eyebrow: ['warn', '1 policy not applied yet'], verdict: '<span class="mono">goproxy</span> is saved, and not applied yet.',
			ex: `<b class="mono">builder</b> takes revision ${fleet.declared} on its next heartbeat. <b class="mono">e2e-host-a.local</b> and <b class="mono">e2e-host-b.local</b> are not connected: what they enforce is known when they are back.`,
			signal: ['ok', 'ok', 'warn', 'ok', 'ok'], figs: [['ok', 4, 'Applied'], ['warn', 1, 'Not applied yet'], ['', fleet.declared, 'Revision']] })
		+ sectionHead('Policies', '5 policies', '3 drafts, yours')
		+ `<section class="panel">${npm}${policies.slice(0, 3).map(row).join('')}${offline}${row(policies[3])}</section>`;
}

// A new project, a page of its own: the repository, its name, its workspaces and its prebuilds, and
// what Create makes. Its views are the draft open and the draft the server refused.
function projectNew(state) {
	const failed = state === 'failed';
	const e = { id: 'project', made: true, phase: failed ? 'failed' : 'editing',
		draft: failed
			? { repo: 'https://github.com/e2e/invoice', ref: 'main', name: 'Invoices', slug: 'Invoices_2', size: 'medium · 2 cores, 4 GB', network: 'The installation’s default: github', image: 'The installation’s default', refs: 'main', keep: '1', every: '10' }
			: { repo: 'https://github.com/e2e/invoices', ref: 'main', name: 'Invoices', slug: 'invoices', size: 'medium · 2 cores, 4 GB', network: 'The installation’s default: github', image: 'The installation’s default', refs: 'main', keep: '1', every: '10' },
		errors: [{ key: 'repo', says: 'No repository at https://github.com/e2e/invoice that your GitHub account can read.' },
			{ key: 'slug', says: 'A project’s slug is lower-case letters, digits and dashes, starting and ending with a letter or digit; not “Invoices_2”.' }] };
	return formPage(e, {
		kind: kinds.project, back: 'Projects', eyebrow: 'Your work / a project', title: 'New project', leave: 'Back to projects',
		line: 'The repository and the workspace that opens it. A private repository is cloned with the owner’s own GitHub account, which no workspace’s disk holds.',
		kept: 'This draft lasts while you move in the console. A reload discards it.',
		sections: [
			['repository', 'Repository', '', [[{ key: 'repo', label: 'Repository', mono: true, hint: 'Such as https://github.com/org/repo.' }, { key: 'ref', label: 'Branch or tag', mono: true, hint: 'What a workspace opens at when none is given.' }]]],
			['name', 'Name', '', [[{ key: 'name', label: 'Name', hint: 'What the console calls it.' }, { key: 'slug', label: 'Slug', mono: true, hint: 'What it is named by: <code>spin workspace create <span class="mono">--project</span> invoices</code>.' }]]],
			['workspaces', 'Its workspaces', 'What a workspace of this project is made with, unless its create names another.', [
				[{ key: 'size', label: 'Size', kind: 'select', options: ['small · 1 core, 2 GB', 'medium · 2 cores, 4 GB', 'large · 4 cores, 16 GB'] }, { key: 'network', label: 'Network policy', kind: 'select', options: ['The installation’s default: github', 'github', 'goproxy', 'web'] }],
				{ key: 'image', label: 'Disk image', kind: 'select', options: ['The installation’s default', 'ubuntu-24.04', 'go-1.27'] }]],
			['prebuilds', 'Prebuilds', 'A ref built ahead each time it moves, so a workspace opened at it starts with its code and create tasks done. Builds run as you, with your GitHub account.', [
				{ key: 'refs', label: 'Prebuilt refs', mono: true, hint: 'Branches or tags, separated by commas. None is no prebuild.' },
				[{ key: 'keep', label: 'Kept per ref', mono: true, hint: '1 to 16.' }, { key: 'every', label: 'Rebuilt from the image every', mono: true, hint: '1 to 64 prebuilds of a ref.' }]]],
		],
		summary: (v) => ({ eyebrow: ['idle', 'Not created yet'], verdict: `<span class="mono">${v.slug}</span>, a project of <span class="mono">${v.repo.replace('https://', '')}</span> at <span class="mono">${v.ref}</span>.`,
			ex: `Its workspaces are medium, with 2 cores and 4 GB of their own, under <b class="mono">github</b>. A prebuild of <b class="mono">${v.refs}</b> is made each time it moves, by you.`,
			figs: [['', 2, 'Cores'], ['', 4, 'GB'], ['', 1, 'Prebuilt ref']] }),
	});
}

// Jobs: what the leading control plane runs on a schedule. Running one now has effects, so its
// confirmation says what it does and what it touches, under its row.
function jobs() {
	const runs = (s) => (s ? `<span class="runs" role="img" aria-label="Its last 16 runs: ${s.includes('x') ? `${s.split('x').length - 1} failed` : 'each succeeded'}">${[...s].map((c) => mark(c === 'x' ? 'err' : 'ok')).join('')}</span>` : '<span class="muted">None yet</span>');
	const all = [
		{ title: 'Vulnerability scan', k: 'err', state: 'Failed', t: '2 h', why: 'Failed its last 2 runs: trivy could not fetch its database.', runs: 'ooooooooooooooxx', act: btn('sm', 'Run again') },
		{ title: 'Prebuilds', k: 'ok', state: 'Running', t: '12 s', why: 'Building <span class="mono">main</span> of payments, which moved 1 min ago.', runs: 'oooooooooooooooo', act: '' },
		{ title: 'Storage collection', k: 'ok', state: 'Succeeded', t: '41 min', why: 'Deleted 1.1 GB that nothing held.', runs: 'oooooooooooooooo',
			confirm: { id: 'storage-collection', level: 'consequences', verb: 'Run now', ask: 'Run storage collection now?',
				does: 'It deletes what the store holds that no disk, snapshot or prebuild needs any more. It runs once now, beside its schedule, for the whole installation.',
				touches: [['The store', '312 objects, 2.4 GB, that nothing holds'], ['Workspaces', 'None: what a workspace holds is kept']], note: 'The run is recorded in the audit log.' } },
		{ title: 'Stuck workspaces', k: 'ok', state: 'Succeeded', t: '1 min', why: 'Found none.', runs: 'oooooooooooooooo' },
		{ title: 'Usage sampling', k: 'ok', state: 'Succeeded', t: '12 s', why: 'Sampled 4 running workspaces.', runs: 'oooooooooooooooo' },
		{ title: 'Notifications', k: 'ok', state: 'Succeeded', t: '54 s', why: 'Sent 2.', runs: 'oooooooooooooooo' },
		{ title: 'Expired sessions', k: 'ok', state: 'Succeeded', t: '3 min', why: 'Ended 1.', runs: 'oooooooooooooooo' },
		{ title: 'Trash erasure', k: 'idle', state: 'Not run yet', t: 'in 3 h', why: 'Due daily at 03:00.', runs: '' },
	];
	const row = (j) => `<tr><td><span class="st-for"><span class="chip ${j.k}">${mark(j.k)}${j.state}</span><span class="said">${j.t}</span></span></td>
		<td class="wrap span"><span class="rank-name">${j.title}</span><span class="why">${j.why}</span></td><td class="desk">${runs(j.runs)}</td>
		<td><div class="actions">${j.act ?? (j.confirm ? `<button class="verb" aria-expanded="true" aria-controls="confirm-${j.confirm.id}">Run now</button>` : verb('Run now'))}</div></td></tr>`
		+ (j.confirm ? `<tr class="sub" id="confirm-${j.confirm.id}"><td colspan="4">${rowConfirm(j.confirm)}</td></tr>` : '');
	return pageHead('What happened / 8 jobs', 'Jobs', 'What the leading control plane runs on a schedule, what needs somebody first.', btn('ghost icon', icon('refresh-cw'), '', ' aria-label="Refresh"'))
		+ spot({ eyebrow: ['err', '1 job failing'], verdict: 'Vulnerability scan failed its last 2 runs.',
			ex: 'Every other job’s last run succeeded, and Prebuilds is running now. Trash erasure has not run yet: it is due at 03:00.',
			signal: all.map((j) => j.k), figs: [['err', 1, 'Failing'], ['ok', 6, 'Succeeded'], ['idle', 1, 'Not run yet']] })
		+ sectionHead('Needs you', '1 job', 'Failing first')
		+ `<div class="cards">${card({ k: 'err', word: 'Failed', t: '2 h', title: 'Vulnerability scan', says: 'trivy could not fetch its database: 503 Service Unavailable. Its last 2 runs failed.', why: true,
			foot: `<span class="said">daily, next in 22 h</span><span class="acts">${btn('sm', 'Run again')}</span>` })}</div>`
		+ sectionHead('All jobs', '8 jobs', 'Failing first')
		+ `<section class="panel"><table class="table"><thead><tr>${th('Status')}${th('Job')}${th('Last 16 runs', 'desk')}${th('')}</tr></thead><tbody>${all.map(row).join('')}</tbody></table></section>`;
}

// Logs: what the installation's services wrote, searched. How a search is written opens under the
// search, and the query and what it found stay where they are.
function logs() {
	const term = (q, says) => `<dt><code>${q}</code></dt><dd>${says}</dd>`;
	const help = disclosure('syntax', 'Search syntax', `<p>A query is terms joined by <code>AND</code>, <code>OR</code> and <code>NOT</code>, each <code>field:value</code>. Words with no field are searched in <code>body.message</code>. The window is the time: a query narrows it and never widens it.</p>
		<div class="help-cols">
			<div>${label('Examples')}<dl>${term('service_name:spin-*', 'What begins with it')}${term('severity_number:[13 TO 17]', 'A range, warn to error')}${term('NOT service_name:spin-runner', 'All but it')}${term('attributes.error:*', 'Where it is set')}</dl></div>
			<div>${label('Fields')}<dl>${term('service_name', 'spin-controlplane, spin-runner, spin-proxy')}${term('severity_text', 'debug, info, warn, error, fatal')}${term('attributes.host_id', 'A runner, by its id')}${term('trace_id', 'One request, in hex')}</dl></div>
			<div>${label('What trips people up')}<dl>${term('severity_text:ERROR', 'Finds nothing: values are lower-case')}${term('timeout dial', 'Two terms with nothing between them are an OR')}</dl></div>
		</div>`);
	const records = [['14:22:51.204', 'error', '“Clock kept in time” failed: its clock is 690.5 ms off its time source, more than 100 ms'],
		['14:17:51.198', 'error', '“Clock kept in time” failed: its clock is 688.2 ms off its time source, more than 100 ms'],
		['14:12:51.190', 'error', '“Clock kept in time” failed: its clock is 684.9 ms off its time source, more than 100 ms']];
	return pageHead('What happened / the last 15 minutes', 'Logs', 'What the installation’s services wrote, newest first.')
		+ spot({ eyebrow: ['err', '3 errors'], verdict: '3 errors in 15 minutes, each from <span class="mono">spin-runner</span> on <span class="mono">builder</span>.',
			ex: 'Its clock is 690.5 ms off its time source. No other service wrote an error.', figs: [['err', 3, 'Errors'], ['warn', 12, 'Warnings'], ['', 1204, 'Records']] })
		+ sectionHead('Search', '3 records', 'Newest first')
		+ `<section class="panel"><div class="tools query"><input class="mono" aria-label="Search" value="severity_text:error AND service_name:spin-runner">
			<div><button class="verb" aria-expanded="true" aria-controls="syntax">Search syntax</button><select aria-label="Window">${['Last 15 minutes', 'Last hour', 'Last 24 hours'].map((w) => `<option>${w}</option>`).join('')}</select>${btn('sm', 'Run')}</div></div>
			${help}
			<table class="table log"><tbody>${records.map(([t, sev, says]) => `<tr><td><span class="said">${t}</span></td><td><span class="mono">spin-runner</span></td><td><span class="chip err">${mark('err')}${sev}</span></td><td class="wrap span">${says}</td></tr>`).join('')}</tbody></table></section>`;
}

// Each screen: its name, what the navigation marks, the crumb, the page's one way to make something,
// how it is drawn and its views, the first the one it opens on.
export const screens = {
	inbox: { name: 'Inbox', nav: 'Inbox', crumb: ['Your work', 'Inbox'], create: btn('', 'New task', 'c'), draw: inbox, states: [['needs', 'Needs you'], ['clear', 'All clear'], ['loading', 'Loading'], ['error', 'Error']] },
	workspaces: { name: 'Workspaces', nav: 'Workspaces', crumb: ['Your work', 'Workspaces'], create: btn('primary', 'New workspace', 'n'), draw: workspaces, states: [['list', 'One list'], ['project', 'By project'], ['stop', 'Stop asked']] },
	workspace: { name: 'Workspace', nav: 'Workspaces', crumb: ['Your work', 'Workspaces', 'payments-refunds'], draw: workspace, states: [['running', 'Running'], ['menu', 'Menu open'], ['stop', 'Stop asked'], ['suspended', 'Suspended'], ['stopped', 'Stopped']] },
	'project-new': { name: 'New project', nav: 'Projects', crumb: ['Your work', 'Projects', 'New project'], draw: projectNew, states: [['open', 'Open'], ['failed', 'Failed']] },
	settings: { name: 'Settings', nav: 'Settings', crumb: ['Your account', 'Settings'], draw: settings, states: [['keys', 'Keys'], ['revoke', 'Revoke asked']] },
	'admin-overview': { name: 'Admin overview', nav: 'Overview', crumb: ['Administration', 'Overview'], draw: overview },
	'admin-runners': { name: 'Admin runners', nav: 'Runners', crumb: ['Administration', 'Runners'], create: btn('primary', 'Add a runner', 'n'), draw: runners },
	'admin-network': { name: 'Admin network', nav: 'Network', crumb: ['Administration', 'Network'], create: btn('primary', 'New policy', 'n', ' aria-expanded="true" aria-controls="row-npm" data-make'), draw: network,
		states: [['open', 'Open'], ['saving', 'Saving'], ['failed', 'Failed'], ['conflict', 'Conflict']] },
	'admin-jobs': { name: 'Admin jobs', nav: 'What happened', crumb: ['Administration', 'What happened', 'Jobs'], draw: jobs },
	'admin-logs': { name: 'Admin logs', nav: 'What happened', crumb: ['Administration', 'What happened', 'Logs'], draw: logs },
};

// What the surfaces do under a hand, once for a frame however often it is drawn. A verb with
// aria-expanded opens what it controls in place and puts the focus on its first field, on a
// confirmation's Cancel when there is none, or keeps it; pressed again, or Discard or Cancel in what
// it opened, or Escape in a confirmation, it closes it and the focus goes back to the verb. A verb that makes something (data-make) only opens its draft row,
// and Discard takes the row away. Nothing traps the focus: Tab leaves an open editor as it leaves
// a row. Opening an editor takes a draft, which closing it keeps once anything in it changed: the
// closed row then says Draft and its verb Resume. Discard drops it, and the row says what is saved
// again. A typed-name confirmation's verb waits for the exact name. A form sends nowhere here.
export function behave(root) {
	const opener = (region) => root.querySelector(`[aria-controls="${region.id}"]`);
	const regionOf = (el) => {
		for (let at = el.parentElement; at && at !== root; at = at.parentElement) if (at.id && opener(at)) return at;
		return null;
	};
	const show = (verb, open) => {
		const region = root.querySelector(`#${verb.getAttribute('aria-controls')}`);
		const row = region.closest('.row-editor');
		region.hidden = !open;
		verb.setAttribute('aria-expanded', String(open));
		if (row && open) row.setAttribute('data-draft', '');
		if (row && !open && !row.hasAttribute('data-changed')) row.removeAttribute('data-draft');
		if (row && !verb.hasAttribute('data-make')) verb.textContent = open ? 'Close' : row.hasAttribute('data-draft') ? 'Resume' : 'Edit';
		(open && (region.querySelector('input, select, textarea') ?? region.querySelector('[data-close]')) || verb).focus();
	};
	root.addEventListener('click', (event) => {
		const b = event.target.closest('button');
		if (!b || !root.contains(b)) return;
		if (b.matches('[aria-controls][aria-expanded]')) show(b, b.hasAttribute('data-make') || b.getAttribute('aria-expanded') !== 'true');
		else if (b.matches('[data-close]')) {
			const region = regionOf(b);
			if (!region) return;
			const row = b.closest('.row-editor');
			row?.removeAttribute('data-changed');
			if (row?.classList.contains('draft-row')) for (const f of row.querySelectorAll('input:not([type=checkbox]), textarea')) f.value = '';
			show(opener(region), false);
		}
	});
	root.addEventListener('input', (event) => {
		const t = event.target;
		t.closest('.row-editor')?.setAttribute('data-changed', '');
		if (t.matches('[data-name]')) t.closest('.row-confirm').querySelector('[data-confirm]').disabled = t.value !== t.dataset.name;
	});
	root.addEventListener('keydown', (event) => {
		if (event.key === 'Escape') event.target.closest('.row-confirm')?.querySelector('[data-close]')?.click();
	});
	root.addEventListener('submit', (event) => event.preventDefault());
}

// An agent's terminal, for a page that shows the sixteen colours at work: [class, text] runs.
const line = (...runs) => runs.map((r) => (Array.isArray(r) ? `<span class="${r[0]}">${r[1]}</span>` : r)).join('');
const prompt = (cmd) => line(['dim', 'agent@payments-refunds'], ' ', ['b', 'payments'], ' ', ['p', '$'], cmd);
export const terminal = () => `<pre class="term" role="img" aria-label="A terminal session">${[
	prompt(' go test ./refunds/...'),
	line(['g', 'ok  '], '\tpayments/refunds\t0.412s'),
	line(['r', 'FAIL'], '\tpayments/refunds/keys\t1.208s'),
	'    keys_test.go:88: a refund keyed twice in 1.2s',
	prompt(' git diff --stat'),
	line(' refunds/keys.go | 14 ', ['g', '+++++++'], ['r', '-----']),
	prompt(' ') + '<span class="cur"> </span>',
].join('\n')}</pre>`;

// What a test page remembers, in this browser alone. Storage can be refused (a private window, a
// blocked site): the page then counts in memory and says so.
export function store(key, initial) {
	let persists = true, value = initial;
	try {
		const raw = localStorage.getItem(key);
		if (raw) value = JSON.parse(raw);
	} catch {
		persists = false;
	}
	return {
		get value() { return value; },
		get persists() { return persists; },
		save(next) {
			value = next;
			try { localStorage.setItem(key, JSON.stringify(value)); } catch { persists = false; }
		},
		clear() {
			value = initial;
			try { localStorage.removeItem(key); } catch { persists = false; }
		},
	};
}
