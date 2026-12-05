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
export const more = (what, size = 'sm') => `<button class="btn ghost icon ${size}" aria-label="More for ${what}">${icon('ellipsis')}</button>`;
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
// state is an amount, in the spot's text.
export const spot = ({ eyebrow: [ek, et], verdict, ex, signal = [], figs = [], failed }) => `<section class="spot${failed ? ' failed' : ''}" aria-label="Verdict">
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
	{ name: 'mobile-app', k: 'idle', state: 'Stopped', proj: 'mobile', run: 'builder', t: '2 h 59 min', agent: 'Asleep; asks you to approve a command', acts: btn('sm', 'Wake'),
		needs: { k: 'warn', word: 'Agent waiting', says: 'Asleep, and its agent asks you to approve a command. Wake it to answer.', where: 'mobile · builder' } },
	{ name: 'payments-refunds', k: 'ok', state: 'Running', proj: 'payments', run: 'builder', t: '26 min', agent: 'Finished <span class="muted">· Add idempotency keys to refunds</span>', use: { own: 2, max: 4, s: series(3, 0.2, 0.15), mem: [1.4, 4] }, acts: `${verb('Stop')}${btn('sm', 'Open in VS Code')}` },
	{ name: 'webhooks', k: 'ok', state: 'Running', proj: 'platform', run: 'builder', t: '1 h 12 min', agent: step(rest[1]), use: { own: 2, max: 4, s: series(11, 1.2, 0.6, [38, 52, 1.4]), mem: [3.3, 4] }, acts: `${verb('Stop')}${btn('sm', 'Open in VS Code')}` },
	{ name: 'ranking-model', k: 'ok', state: 'Running', proj: 'search', run: 'builder', t: '3 h 4 min', agent: `Running a command ${step(rest[2])}`, use: { own: 4, max: 8, s: series(5, 3.1, 1.2, [20, 60, 2.6]), mem: [13.2, 16] }, acts: `${verb('Stop')}${btn('sm', 'Open in VS Code')}` },
	{ name: 'vmutils', k: 'idle', state: 'Stopped', proj: '', run: '', t: '2 days', agent: 'Done <span class="muted">· Pin vmutils</span>', acts: btn('sm', 'Start') },
];
const now = (use) => use.s.at(-1).toFixed(1);
function spark({ own, max, s }) {
	const css = getComputedStyle(document.documentElement);
	const [W, H] = ['--spin-usage-width', '--spin-usage-height'].map((v) => parseFloat(css.getPropertyValue(v)));
	const y = (v) => H - (v / max) * H;
	const line = s.map((v, i) => `${i ? 'L' : 'M'}${((i * W) / (s.length - 1)).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
	return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="CPU over the last hour, now ${s.at(-1).toFixed(1)} of ${own} cores${s.some((v) => v > own) ? ', lent more at times' : ''}">
		<rect class="lent" x="0" y="0" width="${W}" height="${y(own)}"/><line class="own" x1="0" x2="${W}" y1="${y(own)}" y2="${y(own)}"/>
		<path class="area" d="${line} L${W} ${H} L0 ${H} Z"/><path class="line" d="${line}"/><circle class="now" cx="${W}" cy="${y(s.at(-1))}" r="2"/></svg>`;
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
	<td class="use span">${useCell(w)}</td>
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
	} else rows = others.map((w) => wsRow(w, false)).join('');
	const filters = [['All', shown.length], [`${mark('ok')}Running`, count('ok')], [`${mark('idle')}Stopped`, count('idle')], ...(byProject ? [[`${mark('err')}Failed`, count('err')]] : [])];
	return pageHead('Your machines / 7 workspaces in 4 projects', 'Workspaces', 'Each one a virtual machine of its own, and what runs in it.',
		btn('ghost icon', icon('refresh-cw'), '', ' aria-label="Refresh"') + btn('ghost', 'Trash <span class="mono">1</span>'))
		+ spot({ eyebrow: ['warn', '3 workspaces need you'], verdict: '<span class="mono">qboot-73</span> failed. Two agents wait for you.',
			ex: 'The agents in <b class="mono">payments-ledger</b> and <b class="mono">mobile-app</b> ask to run a command; <b class="mono">mobile-app</b> is asleep.',
			signal: wss.map((w) => w.k), figs: [['ok', 4, 'Running'], ['idle', 2, 'Stopped'], ['err', 1, 'Failed']] })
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

// payments-refunds, one workspace: what wants the person, where it runs, what it holds, its agent and
// what happened to it.
function workspace() {
	const w = wss.find((x) => x.name === 'payments-refunds');
	return pageHead('Workspace / payments', 'payments-refunds', 'On <span class="mono">builder</span>, with 2 cores and 4 GB of its own. Running for 26 min.',
		btn('', 'Stop') + btn('primary', 'Open in VS Code') + more('payments-refunds', ''))
		+ tabs([['Overview'], ['Terminal'], ['Logs'], ['History'], ['Settings']], 'Overview')
		+ spot({ eyebrow: ['warn', '2 things want you'], verdict: 'Running, and two things want you. Neither stops it.',
			ex: '<b class="mono">registry.npmjs.org</b> was refused in the last hour, and its agent finished <b>Add idempotency keys to refunds</b>. Checked at 14:10:02.',
			figs: [['', now(w.use), 'Of 2 cores'], ['', w.use.mem[0], 'Of 4 GB'], ['', 6.1, 'Of 20 GB disk']] })
		+ sectionHead('Needs you', '2 things', 'Neither stops it')
		+ `<div class="cards">${card({ k: 'warn', word: 'Refused', t: '11 min', title: 'registry.npmjs.org', mono: true, says: 'Its network allows github and goproxy, and neither reaches npm.',
			foot: `<span class="said">github, goproxy</span><span class="acts">${btn('sm', 'Allow npm')}</span>` })}${card({ k: 'ok', word: 'Finished', t: '12 min', title: 'Add idempotency keys to refunds',
			says: '<span class="link">#1532</span> +182 −47, checks passing, waiting for your review.', foot: `${go('Open #1532')}<span class="said">agent/refund-keys</span>` })}</div>`
		+ `<div class="cols"><div>
			${sectionHead('Where it runs')}<section class="panel">
				${row2('Runner', 'Its host, of the class default: an <span class="mono">m7i.4xlarge</span> in <span class="mono">us-east-1a</span>', `<span class="said">builder</span>${verb('Open')}`)}
				${row2('Network', 'What it may reach; everything else is refused', `<span class="said">github, goproxy</span>${verb('Change')}`)}
				${row2('Ports', 'Reached by anyone signed in to this installation', `<span class="said">8080</span>${verb('Open 8080')}`)}
				${row2('From your computer', 'A shell in it, from your terminal', `<span class="said">spin ssh payments-refunds</span>${verb('Copy')}`)}
			</section>
			${sectionHead('Resources')}<section class="panel">
				${row2('CPU', 'Holds 2 cores, and may borrow up to 4', `<span class="use">${spark(w.use)}<span class="said"><span><b>${now(w.use)}</b>/2 cores</span></span></span>${verb('Resize')}`)}
				${row2('Memory', 'Holds 4 GB; what it does not use stays its own', `<span class="use ok">${meter('ok', 35)}<span class="said"><span><b>${w.use.mem[0]}</b>/4 GB</span></span></span>`)}
				${row2('Disk', 'Volume <span class="mono">3f9a2c1e</span>, published 2 min ago', `<span class="use ok">${meter('ok', 31)}<span class="said"><span><b>6.1</b>/20 GB</span></span></span>`)}
			</section>
		</div><div>
			${sectionHead('Its agent')}<section class="panel">
				${row2('Add idempotency keys to refunds', `<span class="st ok">${mark('ok')}Finished 12 min ago</span>`, verb('Open its chat'))}
				${row2('Branch', 'The head of <span class="link">#1532</span>', '<span class="said">agent/refund-keys</span>')}
			</section>
			${sectionHead('What happened', '6 events', '', go('All of it'))}
			${log([['14:03', '<span class="warn-t">Refused <span class="mono">registry.npmjs.org</span></span>'], ['13:58', 'Its agent finished and opened <span class="link">#1532</span>'], ['13:44', 'Started'],
				['13:43', 'Resumed from a snapshot\'s memory'], ['13:20', 'Suspended after nobody used it'], ['11:36', 'Made on <span class="mono">builder</span>']])}
		</div></div>`;
}

// Settings: who the person is here, and every key that logs in as them.
function settings() {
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
				key('ci deploy', '<span class="mono">sk_9fQm2Lx7</span> · workspace:read, project:read · runs out Mar 1, 2027', 'Revoke')])}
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
		{ name: 'e2e-host-a.local', k: 'err', state: 'Not connected', why: 'Its command stream closed', t: '6 min', pct: 0, held: ['0/16 cores', '0/32 GB'], n: 0, heard: '6 min 46 s', act: 'Cordon' },
		{ name: 'e2e-host-b.local', k: 'err', state: 'Not connected', why: 'Its command stream closed', t: '6 min', pct: 0, held: ['0/16 cores', '0/32 GB'], n: 0, heard: '6 min 46 s', act: 'Cordon' },
	];
	const on = [['ok', 'payments-ledger', '2 cores · 4 GB'], ['ok', 'payments-refunds', '2 cores · 4 GB'], ['ok', 'webhooks', '2 cores · 4 GB'], ['ok', 'ranking-model', '4 cores · 16 GB'], ['idle', 'mobile-app', 'its disk, at rest']];
	const row = (r) => `<tr><td class="wrap"><span class="rank-name mono">${r.name}</span> <span class="said">default</span><span class="why">${r.why}</span></td>
		<td><span class="st-for"><span class="chip ${r.k}">${mark(r.k)}${r.state}</span><span class="said">${r.t}</span></span></td>
		<td class="span"><span class="use ${r.k === 'warn' ? 'warn' : 'ok'}">${meter(r.k === 'warn' ? 'warn' : 'ok', r.pct)}<span class="said">${r.held.map((h) => `<span>${h}</span>`).join('')}</span></span></td>
		<td class="num desk">${r.n}</td><td class="desk"><span class="said">v20261125.01</span></td><td class="desk"><span class="said">${r.heard}</span></td>
		<td><div class="actions">${btn('sm', r.act)}${more(r.name)}</div></td></tr>`
		+ (r.n ? `<tr class="sub"><td colspan="7"><div class="on">${label('On it')}${on.map(([k, name, held]) => `<span class="${k}">${mark(k)}<span class="mono">${name}</span><span class="said">${held}</span></span>`).join('')}</div></td></tr>` : '');
	return pageHead('Administration / 3 runners', 'Runners', 'The hosts workspaces run on, and what each holds.', btn('ghost icon', icon('refresh-cw'), '', ' aria-label="Refresh"'))
		+ tabs([['Runners', 3], ['Registration tokens', 0], ['Versions']], 'Runners')
		+ spot({ eyebrow: ['warn', '3 runners need you'], verdict: 'Only <span class="mono">builder</span> takes work, and it is degraded.',
			ex: 'The other two are not connected. <b class="mono">builder</b> holds 10 of 16 cores and 28 of 32 GB: 4 GB free.',
			signal: all.map((r) => r.k), figs: [['warn', 1, 'Degraded'], ['err', 2, 'Not connected'], ['', 5, 'Workspaces']] })
		+ sectionHead('Needs you', '3 runners', 'Worst first')
		+ `<div class="cards">${card({ k: 'warn', word: 'Degraded', t: '14 s', title: 'builder', mono: true, says: '“Clock kept in time” fails: its clock may be 690.5 ms off its time source. It is the only runner taking work.',
			foot: `<span class="said">5 workspaces</span><span class="acts">${more('builder')}${btn('sm', 'Drain')}</span>` })}${card({ k: 'err', word: 'Not connected', t: '6 min', title: 'e2e-host-a.local, e2e-host-b.local', mono: true,
			says: 'Their command streams closed at 14:16, so they can be told nothing. No workspace is on them.', foot: `<span class="said">0 workspaces</span><span class="acts">${btn('sm', 'Cordon both')}</span>` })}</div>`
		+ sectionHead('All runners', '3 runners', 'Worst first')
		+ `<section class="panel"><table class="table"><thead><tr>${th('Runner')}${th('State, for')}${th('Held')}${th('Workspaces', 'num')}${th('Version')}${th('Heard from')}${th('')}</tr></thead><tbody>${all.map(row).join('')}</tbody></table></section>`
		+ sectionHead('What changed', '4 events', '', go('What happened'))
		+ log([['14:22:51', 'builder', '<span class="warn-t">“Clock kept in time” started failing</span>: 690.5 ms off its time source'],
			['14:16:05', 'e2e-host-b.local', 'Stopped reporting: its command stream closed'],
			['14:16:04', 'e2e-host-a.local', 'Stopped reporting: its command stream closed'],
			['09:12:40', 'builder', 'Registered on release <span class="mono">v20261125.01</span>']]);
}

// Each screen: its name, what the navigation marks, the crumb, the page's one way to make something,
// how it is drawn and its views, the first the one it opens on.
export const screens = {
	inbox: { name: 'Inbox', nav: 'Inbox', crumb: ['Your work', 'Inbox'], create: btn('', 'New task', 'c'), draw: inbox, states: [['needs', 'Needs you'], ['clear', 'All clear'], ['loading', 'Loading'], ['error', 'Error']] },
	workspaces: { name: 'Workspaces', nav: 'Workspaces', crumb: ['Your work', 'Workspaces'], create: btn('primary', 'New workspace', 'n'), draw: workspaces, states: [['list', 'One list'], ['project', 'By project']] },
	workspace: { name: 'Workspace', nav: 'Workspaces', crumb: ['Your work', 'Workspaces', 'payments-refunds'], draw: workspace },
	settings: { name: 'Settings', nav: 'Settings', crumb: ['Your account', 'Settings'], draw: settings },
	'admin-overview': { name: 'Admin overview', nav: 'Overview', crumb: ['Administration', 'Overview'], draw: overview },
	'admin-runners': { name: 'Admin runners', nav: 'Runners', crumb: ['Administration', 'Runners'], create: btn('primary', 'Add a runner', 'n'), draw: runners },
};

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
