// The console, drawn once for every page that shows it: the target (target.html), the laboratory
// (index.html), the five-second test and the recognition test, each in lab.css's components. What it
// draws is world.js's: the names, the figures and the times are there, and the words are here. The
// screens the recognition test shows name nothing of the product, which it shows with the mark and
// the wordmark taken out; the shooter holds them to that.
import { icon } from './icons/lucide.js';
import { audit as recorded, blockedSites, clock, costs, drafts, github as gitHub, jobs as jobList, kernel, kernelRefusals, keys, logs as written, payments, person, policies, notifications, preferences, refunds, refusals, release, runnerEvents, runners as fleet, shells, size, subscriptions, tasks, teams, trash, workspaces as machines } from './world.js';

export const mark = (k) => `<i class="mark ${k}" aria-hidden="true"></i>`;
// The key that does what a control does: always in its aria-keyshortcuts, and on its cap only while
// Alt is held (behave).
const kbd = (key) => `<kbd aria-hidden="true">${key}</kbd>`;
export const btn = (kind, word, key = '', attrs = '') => `<button class="btn ${kind}"${key ? ` aria-keyshortcuts="${key}"` : ''}${attrs}>${word}${key ? kbd(key) : ''}</button>`;
export const verb = (word, danger) => `<button class="verb${danger ? ' danger' : ''}">${word}</button>`;
// A verb that opens what it controls in place, and says whether it is open.
const opens = (word, id, { open = false, danger = false } = {}) => `<button class="verb${danger ? ' danger' : ''}" aria-expanded="${open}" aria-controls="${id}">${word}</button>`;
export const more = (what, kind = 'sm', attrs = '') => `<button class="btn ghost icon ${kind}" ${attrs}aria-label="More for ${what}">${icon('ellipsis')}</button>`;
// What a term means, asked beside it.
const help = (term) => `<button class="help" type="button" aria-haspopup="dialog" aria-label="What is ${term}?">${icon('circle-question-mark')}</button>`;
const refresh = (what = 'Refresh') => btn('ghost icon', icon('refresh-cw'), '', ` aria-label="${what}"`);
// A menu open under the button that opens it: its verbs in groups, each after its icon, and last the
// one that takes something away, whose icon says so.
const menu = (what, groups) => `<span class="menu-at">${more(what, '', 'aria-haspopup="menu" aria-expanded="true" ')}<span class="menu-list" role="menu" aria-label="More for ${what}">${groups.map((g) => g.map(([glyph, word, danger]) => `<button role="menuitem"${danger ? ' class="danger"' : ''}>${icon(glyph)}${word}</button>`).join('')).join('<hr>')}</span></span>`;
// A select with the chevron that says it opens, a search with its glass, and a switch, whose tick is
// drawn in its knob while it is on.
const picks = (options, attrs) => `<span class="picks"><select${attrs}>${options.map(([o, chosen]) => `<option${chosen ? ' selected' : ''}>${o}</option>`).join('')}</select>${icon('chevron-down')}</span>`;
const finds = (what, placeholder, value = '') => `<span class="finds">${icon('search')}<input type="search" aria-label="${what}" placeholder="${placeholder}" value="${value}"></span>`;
export const toggle = (what, on, attrs = '') => `<button class="switch" type="button" role="switch" aria-checked="${on}" aria-label="${what}"${attrs}><i>${icon('check')}</i></button>`;
// A list's filter: what it holds beside its choices, and one that is on or off.
const pick = (what, ...options) => picks(options.map((o) => [o]), ` aria-label="${what}"`);
const filterOf = (what, ...options) => `<label>${what}${picks(options.map((o) => [o]), '')}</label>`;
const only = (what, on) => `<label><input type="checkbox"${on ? ' checked' : ''}>${what}</label>`;
const label = (text, cls = '') => `<span class="rank-label ${cls}">${text}</span>`;
const mono = (text) => `<span class="mono">${text}</span>`;
const said = (text) => `<span class="said">${text}</span>`;
const strong = (text) => `<b class="mono">${text}</b>`;
export const badge = (k, word) => `<span class="badge rank-label ${k}">${mark(k)}${word}</span>`;
const chip = (k, word) => `<span class="chip ${k}">${mark(k)}${word}</span>`;
const stateFor = (k, word, t) => `<span class="st-for">${chip(k, word)}${said(t)}</span>`;
export const go = (word) => `<a href="#" class="go">${word}${icon('arrow-right')}</a>`;
// A path, which may break after a slash and nowhere else.
const path = (p) => `<span class="path">${p.replace(/(?<=.)\//g, '/<wbr>')}</span>`;
// A section's heading, how many it holds, and on the right what orders it or what adds to it.
const sectionHead = (title, n, note, act) => `<div class="sec-head"><div><h2 class="rank-section">${title}</h2>${n ? `<span class="count">${n}</span>` : ''}</div>${act ?? (note ? label(note, 'sec-note') : '')}</div>`;
export const th = (h, cls = '') => `<th class="rank-label ${cls}">${h}</th>`;
// A row of a panel: its state's mark when it has one, its name over the line that says what it
// governs or why, its value, and its verbs in a slot of their own, so that a panel's values end on
// one line. A row the keys move over (item) says when it is the selected one.
export const row2 = (name, why, value = '', { k, verbs = '', item, selected } = {}) => `<div class="row2${item ? ' item' : ''}"${selected ? ' aria-current="true"' : ''}>${k ? `<span class="lead">${mark(k)}</span>` : ''}<div class="k"><b class="rank-name">${name}</b>${why && `<span>${why}</span>`}</div><div class="v">${value}${verbs ? `<span class="verbs">${verbs}</span>` : ''}</div></div>`;
export const meter = (k, pct) => `<span class="meter ${k}" role="img" aria-label="${pct}% held"><i style="width:${pct}%"></i></span>`;
// A card: what needs the person. What a verb at its foot opens (under) is under the foot.
export const card = ({ k, word, t = '', title, mono, says, why, foot, selected, under = '' }) => `<article class="card ${k}"${selected ? ' aria-current="true"' : ''}>
	<div class="top">${badge(k, word)}${said(t)}</div>
	<h3 class="rank-name${mono ? ' mono' : ''}">${title}</h3><p class="${why ? 'why' : ''}">${says}</p>
	<div class="foot">${foot}</div>${under}</article>`;
const fact = (key, value) => `<div class="fact"><span>${key}</span><span>${value}</span></div>`;
const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const numbers = ['No', 'One', 'Two', 'Three', 'Four', 'Five'];
const and = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);

// How long, as the console says it: two units at most, and the smaller only while it says anything.
const span = (minutes) => {
	const [m, h, d] = [Math.floor(minutes), Math.floor(minutes / 60), Math.floor(minutes / 1440)];
	if (d) return `${d} d${h % 24 ? ` ${h % 24} h` : ''}`;
	if (h) return `${h} h${m % 60 ? ` ${m % 60} min` : ''}`;
	return m ? `${m} min` : `${Math.round(minutes * 60)} s`;
};
// The clock time of what happened `minutes` ago, to the minute or to the second.
const at = (minutes, seconds) => new Date(Date.parse(clock) - minutes * 60_000).toISOString().slice(11, seconds ? 19 : 16);
const day = (minutes, year) => new Date(Date.parse(clock) - minutes * 60_000).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: year ? 'numeric' : undefined });

// A chart: what it counts, stacked as bars over rules a hairline wide, its axes' words in the axis
// rank. A part is [what it is, how much], from the foot up, and takes the fill of the class it names.
// Each thing the legend keys is said beside its fill, which is a shape as well where it is no bar.
const swatch = (k) => `<i class="swatch ${k}" aria-hidden="true"></i>`;
const stack = (parts, top) => {
	const held = parts.filter(([, n]) => n), whole = held.reduce((sum, [, n]) => sum + n, 0);
	return `<span class="stack" style="height:${(100 * whole) / top}%">${held.map(([k, n]) => `<i class="part ${k}" style="flex-grow:${n}"></i>`).join('')}</span>`;
};
// Its rules are at `ticks`, values from 0 to the plot's height; its foot's words at `places`, each a
// fraction along it, an end's kept inside it. What it says at one place, read, is over the plot beside a band behind its bar.
const plot = ({ kind = '', what, stacks, ticks, places, end = '', over = '', read }) => `<div class="plot ${kind}">
	<div class="y rank-axis" aria-hidden="true">${ticks.map((t) => `<span>${t}</span>`).join('')}</div>
	<div class="area" role="slider" tabindex="0" aria-label="${what}" aria-valuemin="1" aria-valuemax="${stacks.length}" aria-valuenow="${(read?.at ?? stacks.length - 1) + 1}"${read ? ` aria-valuetext="${read.name}: ${read.rows.map(([, value, name]) => `${value} ${name}`).join(', ')}"` : ''}>
		${read ? `<i class="band" style="left:${(100 * read.at) / stacks.length}%;width:${100 / stacks.length}%"></i>` : ''}${ticks.map((_, i) => `<i class="rule" style="bottom:${(100 * i) / (ticks.length - 1)}%"></i>`).join('')}
		<div class="stacks">${stacks.join('')}</div>${over}
		${read ? `<div class="readout" style="--at:${(read.at + 0.5) / stacks.length}"><p class="rank-axis">${read.name}</p><dl>${read.rows.map(([k, value, name]) => `<div><dt>${swatch(k)}${name}</dt><dd class="rank-axis">${value}</dd></div>`).join('')}</dl></div>` : ''}
	</div>
	<div class="end rank-axis" aria-hidden="true">${end}</div>
	<div class="x rank-axis" aria-hidden="true">${places.map(([word, x]) => `<span style="--at:${x};--back:${x === 0 || x === 1 ? x : 0.5}">${word}</span>`).join('')}</div></div>`;

// The navigation: the person's work, then their teams and what is in each, or, in Administration,
// the installation's places. A place with pages lists them while one of them is open.
const work = [['Workspaces', 'monitor'], ['Agents', 'bot']];
const places = [['Overview', 'activity'], ['Runners', 'server'], ['Network', 'globe'], ['Kernel protection', 'shield'], ['Storage', 'database'], ['Metrics', 'chart-no-axes-combined'], ['Runbooks', 'book-open'],
	['What happened', 'history', ['Timeline', 'Logs', 'Traces', 'Audit log', 'Jobs', 'Indexes']], ['People and access', 'key-round', ['Users', 'Roles', 'Security']],
	['Installation', 'sliders-horizontal', ['Installation settings', 'Integrations', 'Extensions', 'Costs', 'Upatches', 'Vulnerabilities']]];
// Kernel protection is a proposal (spin-stack/spin#4450's step 3): the navigation names it on its own
// page alone until the operator takes it, and then on every one of Administration's.
const placesFrom = (current) => places.filter(([name]) => name !== 'Kernel protection' || name === current);
const navLink = (name, ic, current, n) => `<a href="#"${name === current ? ' aria-current="page"' : ''}>${icon(ic)}${name}${n ? `<span class="n said">${mark('warn')}${n}</span>` : ''}</a>`;
const navPage = (name, current) => `<a href="#" class="page"${current ? ' aria-current="location"' : ''}>${name}</a>`;
// A team and a project, each its kind's icon before its name wherever one is named.
const glyphs = { team: 'users', project: 'folder-git' };
const named = (kind, name) => `<span class="kind">${icon(glyphs[kind])}${name}</span>`;
// The teams as a tree: each over the teams below it, then its projects. The page's own team or project
// is `current`, the project the page is of but not about is `of`, [team, project], and `folded` are the
// teams the person folded, each saying how many projects of its own it holds.
const holding = (t) => and([t.projects.length && count(t.projects.length, 'project'), t.teams.length && count(t.teams.length, 'team')].filter(Boolean));
const node = (kind, name, level, at, fold) => `<div class="node" style="--level:${level}"><a href="#"${at ? ` aria-current="${at}"` : ''}><span class="name">${icon(glyphs[kind])}<span>${name}</span></span></a>${fold ? `<button class="fold" aria-expanded="${fold.open}" aria-controls="${fold.id}" aria-label="${fold.says}">${fold.n ? `<span>${fold.n}</span>` : ''}${icon('chevron-down')}</button>` : ''}</div>`;
const branch = (t, level, on) => {
	const id = `team-${t.name.toLowerCase().replaceAll(' ', '-')}`, says = holding(t), open = !on.folded.includes(t.name);
	const list = (what, items) => (items.length ? `<ul aria-label="${what} in ${t.name}">${items.join('')}</ul>` : '');
	return `<li>${node('team', t.name, level, t.name === on.current && 'page', says && { id, open, n: t.projects.length, says: `${says} in ${t.name}` })}
		${says && `<div class="in" id="${id}" style="--level:${level}"${open ? '' : ' hidden'}>${list('Teams', t.teams.map((s) => branch(s, level + 1, on)))}${list('Projects', t.projects.map((p) => `<li>${node('project', p, level + 1, on.of.join() === [t.name, p].join() && 'location')}</li>`))}</div>`}</li>`;
};
const teamsNav = (on) => `<nav class="nav" aria-label="Teams"><span class="of">${label('Teams')}<a href="#"${on.current === 'All teams' ? ' aria-current="page"' : ''}>All</a></span><ul class="tree">${teams.map((t) => branch(t, 0, on)).join('')}</ul></nav>`;

// Where a line of a rank will be while it is read, a bar of a width in it.
const skel = (width, rank = 'body') => `<i class="skel rank-${rank}" style="width:${width}"></i>`;
// The frame before anything has said who the person is: what every page of the console has - its mark,
// its bar, the places its navigation will name - and no page, since what they may open is not known.
const coldShell = () => `<div class="shell" aria-busy="true" aria-label="Loading">
	<aside class="side"><div class="brand"><img src="logos/mark-clear-256.png" alt=""><span class="rank-section">Spinbox</span></div>
		<span class="search"></span>
		<div class="nav">${skel('64px', 'label')}${['96px', '64px', '112px', '80px', '96px'].map((w) => skel(w)).join('')}</div>
	</aside>
	<main class="main"><header class="bar"><div class="crumb">${skel('160px')}</div></header></main>
</div>`;

// A step of the bar's path: a word, or [kind, name] for a team or a project, after its icon.
const step = (c) => (Array.isArray(c) ? named(...c) : c);
// A screen in its frame, in one of its views: the navigation, the bar and the page. brand is whether
// the navigation says whose console it is: with it off, a block stands where the mark was and another
// where the wordmark was. The view keys is Alt held, which shows each control's key.
export const shell = ({ nav: current, page: open, of = [], folded = [], admin, crumb, draw }, state, theme, { brand = true } = {}) => (state === 'cold' ? coldShell() : `<div class="shell${state === 'keys' ? ' keys' : ''}">
	<aside class="side" aria-label="Navigation">
		<div class="brand">${brand ? '<img src="logos/mark-clear-256.png" alt=""><span class="rank-section">Spinbox</span>' : '<i class="no-mark"></i><i class="no-word rank-section"></i>'}</div>
		<button class="search" aria-keyshortcuts="Meta+K">${icon('search')}<span>Search</span>${kbd('⌘K')}</button>
		<nav class="nav" aria-label="Your work">${label('Your work')}${work.map(([name, ic]) => navLink(name, ic, current, name === 'Workspaces' && !['clear', 'loading', 'error'].includes(state) && needing.length)).join('')}</nav>
		${admin ? `<nav class="nav" aria-label="Administration">${label('Administration')}${placesFrom(current).map(([name, ic, pages]) => navLink(name, ic, current) + (pages && name === current ? pages.map((p) => navPage(p, p === open)).join('') : '')).join('')}</nav>` : teamsNav({ current, of, folded })}
		<div class="foot">
			<nav class="nav" aria-label="You">${admin ? '' : navLink('Administration', 'sliders-horizontal')}${navLink('Settings', 'settings-2', current)}</nav>
			<div class="who"><span class="avatar rank-label">${person.initials}</span><div><b>${person.name}</b><span>${person.email}</span></div></div>
		</div>
	</aside>
	<main class="main">
		<header class="bar">
			<button class="btn ghost icon menu" aria-label="Open the navigation">${icon('menu')}</button>
			<div class="crumb">${crumb.slice(0, -1).map((c) => `<span class="desk">${step(c)}</span><span class="desk">${icon('chevron-right')}</span>`).join('')}<b>${step(crumb.at(-1))}</b></div>
			<div class="acts">${btn('ghost icon', icon(theme === 'dark' ? 'sun' : 'moon'), '', ` data-toggle-theme aria-label="Switch to ${theme === 'dark' ? 'light' : 'dark'} mode"`)}</div>
		</header>
		<div class="content">${draw(state)}</div>
	</main>
</div>`);

// A page's head: what it counts over its title, its line, and its actions, the one it is for last
// and filled.
const pageHead = (eyebrow, title, line, acts = '') => `<header class="head"><div>${label(eyebrow)}<h1 class="rank-title">${title}<span class="cur" aria-hidden="true">_</span></h1><p>${line}</p></div><div class="acts">${acts}</div></header>`;
// A page's views, each [name, count], the one shown in the selected tint.
const tabs = (items, current) => `<nav class="tabs" aria-label="Views">${items.map(([name, n]) => `<a href="#"${name === current ? ' aria-current="page"' : ''}>${name}${n === undefined ? '' : label(n)}</a>`).join('')}</nav>`;

// A page's verdict on the spot: what it is about, the sentence, what explains it, a segment per
// thing the page counts where they are enough to have a shape, and the counts beside it, each [state, figure, label]; a figure with no
// state is an amount, in the spot's text. The light it is in follows the eyebrow's state.
const spotLight = { warn: ' light-warning', err: ' light-error' };
const shape = 5;
export const spot = ({ eyebrow: [ek, et], verdict, ex, signal = [], figs = [], failed }) => `<section class="spot${spotLight[ek] ?? ''}${failed ? ' failed' : ''}" aria-label="Verdict">
	<div class="say"><div class="eyebrow rank-label ${ek === 'warn' ? '' : ek}">${mark(ek)}${et}</div><h2 class="rank-verdict">${verdict}</h2><p>${ex}</p>
	${signal.length >= shape ? `<div class="signal" aria-hidden="true">${signal.map((k) => `<i class="${k}"></i>`).join('')}</div>` : ''}</div>
	${figs.length ? `<div class="figs">${figs.map(([k, n, what]) => `<div class="fig ${k}"><b class="rank-figure">${n}</b><span class="rank-label">${k ? mark(k) : ''}${what}</span></div>`).join('')}</div>` : ''}
</section>`;
// A page being read: the spot and the rows it will have, in their places, each as tall as what it
// waits for.
const loadingSpot = () => `<section class="spot" aria-label="Verdict" aria-busy="true"><div class="say">${skel('30%', 'label')}${skel('60%', 'verdict')}${skel('80%')}</div>
	<div class="figs">${`<div class="fig">${skel('40%', 'figure')}${skel('70%', 'label')}</div>`.repeat(3)}</div></section>`;
const loadingRows = (n) => `<section class="panel rows" aria-label="Loading" aria-busy="true">${Array.from({ length: n }, (_, i) => `<div class="row2"><div class="k">${skel(['28%', '20%', '24%'][i % 3], 'name')}${skel(['52%', '44%', '58%'][i % 3])}</div><div class="v">${skel('80px')}</div></div>`).join('')}</section>`;
// A page whose object is not read: its title, which the link to it said, and its views, over the same.
const pageLoading = (title, views) => `<header class="head" aria-busy="true"><div>${skel('128px')}<h1 class="rank-title">${title}<span class="cur" aria-hidden="true">_</span></h1>${skel('320px')}</div></header>${views}${loadingSpot()}<div class="sec-head">${skel('160px', 'section')}</div>${loadingRows(5)}`;

// A workspace's state as its chip, and what a start of one at rest is called.
const states = { failed: ['err', 'Failed', 'Start again'], running: ['ok', 'Running'], suspended: ['idle held', 'Suspended', 'Resume'], stopped: ['idle', 'Stopped', 'Start'] };
const runs = (w) => w.state === 'running';
const project = (w) => w.project || '<span class="muted">Not on a project</span>';
const now = (w) => w.cpu.at(-1).toFixed(1);

// Why a workspace needs the person and the one step that answers it: it failed, or its agent waits
// on them, awake or asleep. `key` answers it while its card is the selected one. `of` is the tasks
// its own is read from, the first that is its.
const taskOf = (w, of) => of.find((t) => t.workspace === w.name);
const needOf = (w, of = tasks) => {
	const task = taskOf(w, of);
	if (w.state === 'failed') return { k: 'err', word: 'Failed', says: w.failure, why: true, act: 'Start again', key: 's' };
	if (task?.kind === 'request') return { k: 'warn', word: 'Agent waiting', says: `Asks you to approve a command, for <b>${task.title}</b>.`, act: 'Open request' };
	if (task?.kind === 'asleep-request') return { k: 'warn', word: 'Agent waiting', says: 'Asleep, and its agent asks you to approve a command. Resume it to answer.', act: 'Resume', key: 's' };
	return null;
};
const needing = machines.filter((w) => needOf(w));
// Its chip: its state, or that its agent waits on the person while it runs.
const chipOf = (w, of) => (runs(w) && needOf(w, of) ? ['warn', 'Agent waiting'] : states[w.state]);

let sparks = 0;
function spark({ vcpus: own, maxVcpus: max, cpu: s }) {
	const fade = `spark-fade-${sparks++}`;
	const css = getComputedStyle(document.documentElement);
	const [W, H] = ['--spin-usage-width', '--spin-usage-height'].map((v) => parseFloat(css.getPropertyValue(v)));
	const y = (v) => H - (v / max) * H;
	const line = s.map((v, i) => `${i ? 'L' : 'M'}${((i * W) / (s.length - 1)).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
	return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="CPU over the last hour, now ${s.at(-1).toFixed(1)} of ${own} vCPUs${s.some((v) => v > own) ? ', lent more at times' : ''}">
		<defs><linearGradient class="fade" id="${fade}" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset="1"/></linearGradient></defs>
		<rect class="lent" x="0" y="0" width="${W}" height="${y(own)}" rx="2"/><line class="own" x1="0" x2="${W}" y1="${y(own)}" y2="${y(own)}"/>
		<path class="area" fill="url(#${fade})" d="${line} L${W} ${H} L0 ${H} Z"/><path class="line" d="${line}"/><circle class="now" cx="${W}" cy="${y(s.at(-1))}" r="2"/></svg>`;
}
const useCell = (w) => (runs(w)
	? `<div class="use">${spark(w)}<span class="said"><span><b>${now(w)}</b>/${w.vcpus} vCPUs${now(w) > w.vcpus ? ' <span class="link">+lent</span>' : ''}</span><span>${w.usedGb}/${w.gb} GB</span></span></div>`
	: '<span class="muted none" aria-label="Not running">—</span>');

// What a workspace's agent asks, does now or left, and nothing where it has no task.
const agentSays = {
	request: () => 'Asks you to approve a command',
	'asleep-request': () => 'Asleep; asks you to approve a command',
	'failed-workspace': (t, w) => `<span class="err-t">${w.failure}</span>`,
	finished: (t) => `Finished <span class="muted">· ${t.title}</span>`,
	working: (t) => `Editing ${path(t.file)} ${said(`· ${span(t.minutes)} ago`)}`,
	'running-command': (t) => `Running a command ${said(`· ${span(t.minutes)} ago`)}`,
	asleep: (t) => `Asleep <span class="muted">· ${t.title}</span>`,
};
export const workspaceRow = (w, { byProject, of = tasks } = {}) => {
	const [k, word] = chipOf(w, of), task = taskOf(w, of);
	const need = needOf(w, of);
	const acts = need ? btn('sm', need.act) : runs(w) ? `${verb('Suspend')}${btn('sm', 'Open in VS Code')}` : btn('sm', states[w.state][2]);
	return `<tr>
	<td><span class="rank-name mono">${w.name}</span></td>
	<td>${stateFor(k, word, span(w.minutes))}</td>
	<td class="wrap span">${task ? agentSays[task.kind](task, w) : ''}</td>
	<td class="hour span">${useCell(w)}</td>
	<td class="where wide">${byProject ? '' : `<span>${project(w)}</span>`}${said(w.runner || 'not placed')}</td>
	<td><div class="actions">${acts}${more(w.name)}</div></td>
</tr>`;
};

// What agents left for the person to look at: why each is here, where it is, and its verbs, the one
// that goes to it and Done, which takes it off the list.
const reviews = {
	'failed-run': (t) => ['err', `Run failed · ${t.failure} · ${span(t.minutes)}`, 'Open'],
	'not-sent': (t) => ['err', `Not sent · It cannot be sent as it is: write it again · ${span(t.minutes)}`, 'Write it again'],
	quiet: (t) => ['warn', `Quiet · No activity for ${span(t.minutes)}`, 'Open'],
	stopped: (t) => ['idle', `Run stopped · ${span(t.minutes)}`, 'Open'],
	finished: (t) => ['ok', `Finished · ${span(t.minutes)} · <a href="#" class="link">#${t.pull.number}</a> +${t.pull.additions} −${t.pull.deletions} · checks ${t.pull.checks} · ${t.pull.state}`, 'Review'],
};
export const toReview = tasks.filter((t) => t.kind in reviews);
export const reviewRow = (t, selected) => {
	const [k, why, word] = reviews[t.kind](t);
	return row2(t.title, why, mono(t.workspace), { k, verbs: verb(word) + verb('Done'), item: true, selected });
};

// Workspaces: what needs the person as cards, what agents left to review, and every other machine in
// a table. All clear is the same machines once each question is answered, nothing is left to review
// and the failed one is in the trash; Keys shown is Alt held with qboot-73's card selected.
function workspaces(state) {
	const head = (counted, acts) => pageHead(`Your machines${counted}`, 'Workspaces', 'Each one a virtual machine of its own, and what runs in it.', acts);
	const make = btn('primary', `${icon('plus')}New workspace`, 'n');
	if (state === 'loading') return head('', refresh() + make) + loadingSpot() + loadingRows(4);
	if (state === 'error') return head('', btn('primary', 'Try again')) + spot({ eyebrow: ['err', 'Your workspaces did not load'], verdict: 'The control plane did not answer.', failed: true,
		ex: 'Your workspaces are as they were: nothing was started, stopped or deleted. The page reads them again once the connection is back.' });
	const clear = state === 'clear', byProject = state === 'project';
	const of = clear ? tasks.filter((t) => ['working', 'running-command', 'asleep'].includes(t.kind)) : tasks;
	const all = clear ? machines.filter((w) => w.state !== 'failed') : machines;
	const needs = all.filter((w) => needOf(w, of));
	const listed = byProject ? all : all.filter((w) => !needs.includes(w));
	const counted = `${count(all.length, 'workspace')} in ${count(new Set(all.map((w) => w.project).filter(Boolean)).size, 'project')}`;
	const inState = (ws, ...of) => ws.filter((w) => of.includes(w.state)).length;
	const rows = byProject ? Object.entries(Object.groupBy(all, (w) => w.project)).sort(([a, x], [b, y]) => (a === '') - (b === '') || y.length - x.length || a.localeCompare(b)).map(([p, ws]) => {
		const need = ws.filter((w) => needs.includes(w)).length;
		return `<tr class="group"><td colspan="6" class="rank-label">${p || 'Not on a project'}<span>${count(ws.length, 'workspace')}${need ? ` · ${need} ${need === 1 ? 'needs' : 'need'} you` : ''}</span></td></tr>${ws.map((w) => workspaceRow(w, { byProject })).join('')}`;
	}) : listed.map((w) => workspaceRow(w, { of }) + (state === 'stop' && w.name === 'webhooks' ? `<tr class="sub" id="confirm-stop-${w.name}"><td colspan="6">${rowConfirm(stopOf(w))}</td></tr>` : ''));
	const filters = [['All', listed.length], ...['running', 'suspended', 'stopped', 'failed'].map((s) => [`${mark(states[s][0])}${states[s][1]}`, inState(listed, s)])].filter(([, n]) => n);
	const atWork = of.filter((t) => ['working', 'running-command'].includes(t.kind)).length;
	const figs = [['ok', inState(all, 'running'), 'Running'], ['idle', inState(all, 'suspended', 'stopped'), 'At rest'], ['err', inState(all, 'failed'), 'Failed']].filter(([, n]) => n);
	const deletable = all.filter((w) => !runs(w));
	return head(` / ${counted}`, refresh() + btn('ghost', `Trash ${mono(trash.names.length)}`) + opens('Delete all', 'confirm-delete-all', { danger: true }) + make)
		+ `<div class="asked" id="confirm-delete-all" hidden>${rowConfirm({ id: 'delete-all', level: 'typed-name', name: 'delete all', verb: `Delete ${count(deletable.length, 'workspace')}`, ask: `Delete ${deletable.length} of ${all.length} workspaces?`,
			does: 'Each workspace at rest is deleted with what it holds; one that runs is left as it is.',
			touches: [['Deleted', `${and(deletable.map((w) => mono(w.name)))}, with disks, snapshots and chats`], ['Kept', `${and(all.filter(runs).map((w) => mono(w.name)))}: stop one to delete it`]],
			note: `The trash keeps them for ${trash.days} days.`, instead: 'To choose which go, delete each from its own menu.', insteadVerb: 'Show them all' })}</div>`
		+ (clear ? spot({ eyebrow: ['ok', 'All clear'], verdict: 'Nothing needs you.', ex: `${numbers[atWork]} agents are working.`, signal: all.map((w) => chipOf(w, of)[0]), figs })
			: spot({ eyebrow: ['warn', `${count(needs.length, 'workspace')} need you`], verdict: `${mono('qboot-73')} failed. Two agents wait for you.`,
				ex: `The agents in ${strong('payments-ledger')} and ${strong('mobile-app')} ask you to approve a command; ${strong('mobile-app')} is asleep.`,
				signal: [...needs, ...all.filter((w) => !needs.includes(w))].map((w) => chipOf(w, of)[0]), figs }))
		+ (clear ? '' : sectionHead('Needs you', needs.length, 'The next move is yours')
			+ `<div class="cards">${needs.map((w) => {
				const { act, key, ...need } = needOf(w), selected = state === 'keys' && w === needs[0];
				return card({ ...need, t: span(w.minutes), title: w.name, mono: true, selected, foot: `${said(`${w.project} · ${w.runner}`)}<span class="acts">${more(w.name)}${btn('sm', act, selected ? key : '')}</span>` });
			}).join('')}</div>`
			+ sectionHead('To review', toReview.length, 'What agents left for you') + `<section class="panel review">${toReview.map((t) => reviewRow(t)).join('')}</section>`)
		+ sectionHead(byProject || clear ? 'All workspaces' : 'Others', listed.length, byProject ? 'By project' : 'Running and at rest')
		+ `<section class="panel"><div class="tools">${finds('Filter workspaces', 'Name or image')}
			<div><div class="seg" role="group" aria-label="Filter workspaces">${filters.map(([w, n], i) => `<button aria-pressed="${i === 0}">${w} ${label(n)}</button>`).join('')}</div>
			${btn('ghost sm', 'By project', '', ` aria-pressed="${byProject}" data-state="${byProject ? 'list' : 'project'}"`)}</div></div>
			<table class="table"><thead><tr>${['Workspace', 'State, for', 'Agent', 'Last hour', 'Where', ''].map((h) => th(h, h === 'Where' ? 'wide' : '')).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></section>`;
}

// A log of what happened, newest first: its clock time, what it happened to, and what.
export const log = (events) => `<section class="panel"><table class="table log"><tbody>${events.map((e) => `<tr>${e.map((c, i) => (i === 0 ? `<td>${said(c)}</td>` : i === e.length - 1 ? `<td class="wrap span">${c}</td>` : `<td>${mono(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table></section>`;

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
	if (f.kind === 'lines') control = `<textarea id="${id}" class="mono" rows="${Math.max(2, v.length)}"${aria()}>${v.join('\n')}</textarea>`;
	else if (f.kind === 'select') control = picks(f.options.map((o) => [o, o === v]), ` id="${id}"${aria(0, true)}`);
	else if (f.kind === 'file') control = `<input type="file" id="${id}"${aria(0, true)}>`;
	else if (f.kind === 'check') return `<div class="field check"><input type="checkbox" id="${id}"${v ? ' checked' : ''}${aria(0, true)}><div><label for="${id}">${f.label}</label>${hint}</div></div>`;
	else if (f.kind === 'choice') return `<fieldset class="field"${aria(0, true)}><legend>${f.label}</legend>${f.options.map(([o, says]) => `<label class="choice"><input type="radio" name="${id}" value="${o}"${o === v ? ' checked' : ''}><span><b>${o}</b><span>${says}</span></span></label>`).join('')}${hint}</fieldset>`;
	else if (f.kind === 'ports') {
		// A port per row, its protocol beside it, as the policy's rule lists them: 443/tcp, 53/udp, ping.
		const rows = v.map((p, i) => {
			const [n, proto] = p === 'ping' ? ['', 'Ping'] : p.split('/');
			return `<div class="port">${picks(['TCP', 'UDP', 'Ping'].map((o) => [o, o.toLowerCase() === (proto ?? 'tcp').toLowerCase()]), ` aria-label="Protocol of port ${i + 1}"${held(true)}`)}
				<input id="${id}${i ? `-${i}` : ''}" class="mono" aria-label="Port ${i + 1}" value="${n}"${p === 'ping' ? ' placeholder="No port"' : ''}${aria(i)}><button class="verb" type="button"${held(true)}>Remove</button></div>`;
		}).join('');
		// Its rows are too wide to halve, so in a conflict theirs is under yours, each named as elsewhere.
		return `<fieldset class="field"><legend>${f.label}</legend>${theirs ? badge('idle', 'Your draft') : ''}<div class="ports">${rows}</div>${said}${theirs ? beside(e, server) : ''}<span><button class="verb" type="button"${held(true)}>Add a port</button></span>${hint}</fieldset>`;
	} else control = `<input id="${id}"${f.mono ? ' class="mono"' : ''}${f.kind === 'number' ? ` type="number" min="${f.min}" max="${f.max}"` : ''} value="${v}"${f.placeholder ? ` placeholder="${f.placeholder}"` : ''}${aria()}>`;
	const label = `<label for="${id}">${f.label}</label>`;
	if (theirs) return `<div class="field">${label}<div class="vs"><div class="yours">${badge('idle', 'Your draft')}${control}${said}</div>${beside(e, server)}</div>${hint}</div>`;
	return `<div class="field">${label}${control}${said}${hint}</div>`;
}
// The server's value of a field, beside the draft's, in a conflict.
const beside = (e, server) => `<div class="theirs">${badge('warn', `Saved at ${e.server.at}`)}<span class="mono-lines">${(Array.isArray(server) ? server : [server]).map((x) => `<span class="mono">${x}</span>`).join('')}</span></div>`;
// A form's rows: a field, two side by side, which a phone stacks, what is said of them (html), or
// what most leave as it is, folded under a line that says how it is (fold).
const fieldRows = (e, rows) => rows.map((r) => (Array.isArray(r) ? `<div class="pair">${r.map((f) => field(e, f)).join('')}</div>`
	: r.fold ? `<details class="unfold"${r.open ? ' open' : ''}><summary>${icon('chevron-right')}<span><b>${r.fold}</b><span>${r.says}</span></span></summary><div class="fields">${fieldRows(e, r.rows)}</div></details>`
		: r.html ?? field(e, r))).join('');
const fieldsOf = (rows) => rows.flatMap((r) => (r.rows ? fieldsOf(r.rows) : r)).filter((f) => f.key);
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
	return `<div class="row-editor${e.made ? ' draft-row' : ''}"${e.made ? ` id="row-${e.id}"` : ''} data-phase="${e.phase}"${e.phase === 'idle' ? '' : ' data-draft data-changed'}${e.made && !e.open ? ' hidden' : ''}>
		<div class="row2"><div class="k"><b class="rank-name${head.mono ? ' mono' : ''}">${head.name}</b><span>${head.sub}</span></div>
			<div class="v">${draftSays(e, kind)}${head.value ?? ''}${opener || head.more ? `<span class="verbs">${opener}${head.more ?? ''}</span>` : ''}</div></div>
		<form class="editor" id="edit-${e.id}" aria-label="${e.made ? `New ${kind.noun}` : `Edit ${head.name}`}"${e.open || e.made ? '' : ' hidden'}${e.phase === 'saving' ? ' aria-busy="true"' : ''}>
			${errorSummary(e, rows, notDone)}${conflict}
			<div class="fields">${fieldRows(e, rows)}${kind.more ? `<span><button class="verb" type="button"${e.phase === 'saving' ? ' disabled' : ''}>${kind.more}</button></span>` : ''}</div>
			<p class="meaning">${label('What it means')}<span>${kind.meaning(v, e)}</span></p>
			<div class="edit-foot"><p class="says">${footSays(e, kind, notDone)}</p><div class="acts">${btn('ghost', 'Discard', '', ` type="button" data-close${e.phase === 'saving' ? ' disabled' : ''}`)}${sendButton(e, kind)}</div></div>
		</form>
	</div>`;
}

// The list of a page's sections beside them, each [id, title], where the person is on the selected tint.
const railOf = (sections) => `<nav class="rail" aria-label="On this page">${label('On this page')}${sections.map(([id, title], i) => `<a href="#${id}"${i === 0 ? ' aria-current="location"' : ''}>${title}</a>`).join('')}</nav>`;

// A form page: a long thing made on a page of its own, with its way back to its list, its verb in
// its head, which sends the form whose id it names, its sections, and a summary of what Create makes.
// Its summary is the page's spot: the one thing a form page has to say is what it makes. Its draft is
// kept while the person moves inside the console, and its foot says for how long.
export function formPage(e, f) {
	const rows = f.sections.flatMap(([, , , r]) => r);
	return `<div class="form-page">
		<a href="#" class="back">${icon('arrow-left')}${f.back}</a>
		${pageHead(f.eyebrow, f.title, f.line, draftSays(e, f.kind) + (e.phase === 'saving' ? btn('primary', `${f.kind.sending(e)}…`, '', ` type="submit" form="${e.id}" aria-disabled="true"`) : btn('primary', f.kind.send(e), '', ` type="submit" form="${e.id}"`)))}
		<div class="with-rail"><form id="${e.id}" aria-label="${f.title}"${e.phase === 'saving' ? ' aria-busy="true"' : ''}>
			${errorSummary(e, rows, f.kind.made)}
			${f.sections.map(([id, title, intro, r]) => `<section id="${id}">${sectionHead(title)}${intro ? `<p class="intro">${intro}</p>` : ''}<div class="panel"><div class="fields">${fieldRows(e, r)}</div></div></section>`).join('')}
			<section id="summary">${sectionHead('What Create makes')}${spot(f.summary(values(e)))}</section>
			<p class="form-foot">${e.phase === 'failed' ? `Nothing was ${f.kind.made}, and your values are kept. ` : ''}${f.kept}</p>
		</form>${railOf([...f.sections, ['summary', 'What Create makes']])}</div>
	</div>`;
}

// A confirmation in the row it acts on, at the level its action asks:
//   none          reversible: it runs, and its result is said in the row with what undoes it;
//   consequences  it has effects: what it does and what it touches, then Cancel and its verb;
//   typed-name    irreversible and wide - revoke a runner, delete a team, force-delete a
//                 workspace, delete all: its verb waits for the exact name, and the safer thing
//                 (cordon, stop) is named beside it.
// One whose action takes something away says so (takes), and its verb is in the destructive fill;
// any other's is in the accent. One that is decided on what happened shows that first (evidence), and
// one that is kept with why asks it last (reason): its verb waits for some words.
export function rowConfirm(c) {
	if (c.level === 'none') return `<div class="row-confirm" data-level="none" role="status">${mark(c.k)}<span>${c.says}</span>${verb(c.undo)}</div>`;
	const q = `confirm-${c.id}-q`;
	const typed = c.level === 'typed-name';
	const takes = typed || c.takes;
	return `<div class="row-confirm${takes ? ' takes' : ''}" data-level="${c.level}" role="group" aria-labelledby="${q}">
		<div class="asks"><h3 class="rank-section" id="${q}">${c.ask}</h3><p>${c.does}</p>${c.evidence ?? ''}
			${c.touches ? `<dl class="kv">${c.touches.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>` : ''}${c.note ? `<p>${c.note}</p>` : ''}
			${c.reason ? `<div class="field"><label for="confirm-${c.id}-why">${c.reason.label}</label><input id="confirm-${c.id}-why" data-reason value="${c.reason.value}" aria-describedby="confirm-${c.id}-why-hint"><p class="hint" id="confirm-${c.id}-why-hint">${c.reason.hint}</p></div>` : ''}
			${typed ? `<p class="instead">${c.instead}${verb(c.insteadVerb)}</p>
			<div class="field"><label for="confirm-${c.id}-name">Type <span class="mono">${c.name}</span> to confirm</label><input id="confirm-${c.id}-name" class="mono" data-name="${c.name}" autocomplete="off" spellcheck="false"></div>` : ''}</div>
		<div class="acts">${btn('', 'Cancel', '', ' type="button" data-close')}${btn(takes ? 'danger' : 'primary', c.verb, '', ` type="button" data-confirm${typed || c.reason?.value === '' ? ' disabled' : ''}`)}</div>
	</div>`;
}

// Help beside the control it explains, opened by a verb beside it: what it says opens under the
// control, and the query and what it found stay where they are.
export const disclosure = (id, title, body, open) => `<section class="disclosure" id="${id}" aria-label="${title}"${open ? '' : ' hidden'}>${body}</section>`;

// What changes from one surface to another of the same object: a policy's fields, what its draft
// means and what saving it does; a port's.
const kinds = {
	policy: {
		noun: 'policy', made: 'created',
		fields: (e) => [...(e.made ? [{ key: 'name', label: 'Name', mono: true, hint: 'What a workspace names it by: letters, digits, - and _, up to 32.' }] : []),
			[{ key: 'destinations', label: 'Destinations', kind: 'lines', hint: 'One per line, a domain name (exact, or starting with *.), an IPv4 address or a prefix, or none for every address.' },
				{ key: 'ports', label: 'Ports', kind: 'ports', hint: 'A port or a range, such as 8000-8100, or none for every port.' }],
			{ key: 'brokered', label: 'Brokered', kind: 'check', hint: 'The runner’s egress proxy stands in for these names: a machine reaches them through it, and it sets the headers below.' }],
		more: 'Add a rule',
		meaning: (v, e) => `A workspace under <span class="mono">${v.name ?? e.id}</span> reaches ${reach(v)}, and nothing else.`,
		saves: (e) => `${e.made ? 'Create' : 'Save'} sends it to the runners: each takes it on its next heartbeat.`,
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
	kernelPolicy: {
		noun: 'kernel policy', made: 'created',
		fields: (e) => [...(e.made ? [{ key: 'name', label: 'Name', mono: true, hint: 'Letters, digits, - and _, up to 32.' }] : []), { key: 'says', label: 'Description', hint: 'What it is for, said beside its name.' },
			{ html: '<b>Rules</b>' }, ...kernel.rules.map((r) => ({ key: r.name, kind: 'check', label: mono(r.name), hint: `${r.says}. From ${r.package ? `${r.from}, ${r.package}` : r.from}.` }))],
		meaning: (v, e) => { const has = kernel.rules.filter((r) => v[r.name]); return has.length ? `A workspace with it loads ${and(has.map((r) => mono(r.name)))}.` : e.made ? 'It has no rule yet: a workspace with it loads nothing of it.' : 'It has no rule: a workspace with it loads nothing of it.'; },
		saves: (e) => (e.made ? 'Create takes your passkey. No workspace loads it until it is given to one, or to a size.' : 'Save takes your passkey, and each workspace with it loads and unloads what changed.'),
		send: (e) => (e.made ? 'Create' : 'Save'),
		sending: (e) => (e.made ? 'Creating' : 'Saving'),
	},
	project: { made: 'created', send: () => 'Create project', sending: () => 'Creating' },
	registry: { made: 'created', send: () => 'Create registry', sending: () => 'Creating' },
};
// What a policy lets a workspace reach: its destinations on its ports.
const reach = ({ destinations, ports }) => `${destinations.length ? and(destinations.map(mono)) : 'every address'}, on ${ports.length ? and(ports.map(mono)) : 'every port'}`;

// What a stop asks, in a workspace's row and under its page's head: it takes what its processes hold.
const stopOf = (w) => ({ id: `stop-${w.name}`, level: 'consequences', takes: true, verb: 'Stop', ask: `Stop <span class="mono">${w.name}</span>?`,
	does: 'Stop asks its machine to shut down, and a start boots its disk again. To keep its processes as they are, suspend it instead: Resume picks up where it was.',
	touches: [['Gone', 'Its running processes, and what they have not written to its disk'], ['Kept', 'Its disk, its snapshots and its name']] });

// An id, or an address, with the button that copies it.
const copied = (value, what) => `<span class="copied">${value}${btn('ghost icon sm', icon('copy'), '', ` aria-label="Copy ${what}"`)}</span>`;
const shortId = (id) => id.slice(-8);

// payments-refunds, one workspace: what wants the person, its agent, where it runs, its ports and what
// it holds, and beside them what protects it, what happened to it and what it is. Running, with a port
// being published or its menu open, with the confirmation a stop asks open under its head, or at rest:
// suspended with its memory or stopped with its disk, each saying which and drawing no use.
function workspace(state) {
	const live = state === 'desktop';
	const views = tabs([['Overview'], ['Terminal'], ['Desktop'], ['Traffic'], ['Logs'], ['Settings']], live ? 'Desktop' : 'Overview');
	if (state === 'reading') return pageLoading(refunds.name, views);
	const w = machines.find((x) => x.name === refunds.name), thread = taskOf(w, tasks);
	const rest = ['suspended', 'stopped'].includes(state), suspended = state === 'suspended';
	const { runner, checkout, refused, ports, snapshots: [snapshot] } = refunds;
	const listening = rest ? [] : ports.listening;
	const allows = w.policies.join(', ');
	const holds = `${mono(w.runner)}, with ${w.vcpus} vCPUs and ${w.gb} GB of its own`;
	const left = `You ${suspended ? 'suspended' : 'stopped'} it at ${at(refunds.putDown)}.`;
	return pageHead(`Workspace / ${w.project}`, w.name, `On ${holds}. ${rest ? `${states[state][1]} for ${span(refunds.putDown)}` : `Running for ${span(w.minutes)}`}.`,
		verb('What it needs') + (rest ? btn('primary', `${icon('play')}${states[state][2]}`, 's') : btn('', `${icon('pause')}Suspend`) + btn('primary', `${icon('code-xml')}Open in VS Code`, 'v'))
		+ (state === 'menu' ? menu(w.name, [[['terminal', 'Open a terminal'], ['user-plus', 'Share'], ['globe', 'Publish a port'], ['camera', 'Take a snapshot']], [['copy', 'Clone'], ['arrow-right-left', 'Move'], ['square', 'Stop']], [['trash-2', 'Delete', true]]]) : more(w.name, '')))
		+ (state === 'stop' ? `<div class="asked">${rowConfirm(stopOf(w))}</div>` : '')
		+ (live ? `<div class="places">${views}<button class="btn waits warn" aria-expanded="false">${mark('warn')}<b class="few" aria-hidden="true">1</b><b class="says">1 thing wants you</b><span class="says">${mono(refused.name)} was refused in the last hour.</span></button></div><div class="live" role="img" aria-label="The desktop"></div>` : views
		+ (rest ? spot({ eyebrow: [states[state][0], states[state][1]], verdict: suspended ? 'Suspended with its memory. Resume picks up where it was.' : 'Stopped. Its disk is kept, and Start boots it again.',
			ex: `${left} ${suspended ? 'Its processes, its terminal and its agent are as they were' : 'Its processes ended, and what they wrote to its disk is there'}. One thing still wants you. Checked at ${at(0, true)}.` })
		: spot({ eyebrow: ['warn', '1 thing wants you'], verdict: 'Running, and one thing wants you. It does not stop it.',
			ex: `${strong(refused.name)} was refused in the last hour. Checked at ${at(0, true)}.`,
			figs: [['', now(w), `Of ${w.vcpus} vCPUs`], ['', w.usedGb, `Of ${w.gb} GB`]] }))
		+ sectionHead('Needs you', 1, rest ? '' : 'It does not stop it')
		+ `<div class="cards">${card({ k: 'warn', word: 'Refused', title: refused.name, mono: true, says: `It was refused in the last hour: its network allows ${and(w.policies)}, and the ${refused.policy} policy lets it through.`,
			foot: `${said(allows)}<span class="acts">${btn('sm', `Allow ${refused.policy}`)}</span>` })}</div>`
		+ `<div class="cols"><div>
			${sectionHead('Ask its agent')}<form class="panel ask"><textarea rows="3" aria-label="What the agent should do" placeholder="What should the agent do in ${w.name}?"></textarea>
				<div class="edit-foot"><p class="says">${rest ? `It is ${state}, and asking ${suspended ? 'resumes' : 'starts'} it. ` : ''}A new thread, on this machine and its files.</p>${btn('', 'Start', '', ' type="submit"')}</div></form>
			${sectionHead('Its threads', 1, '', btn('sm', 'Open'))}<section class="panel">
				${row2(thread.title, `Agent idle · ${thread.model} · ${span(thread.minutes)} ago · ${mono(w.project)}`, '', { k: 'idle', verbs: verb('Open its chat') })}
			</section>
			${sectionHead('Where it runs')}<section class="panel">
				${row2(`Runner${help('Runner')}`, `Its host, of the class ${runner.class}: an ${mono(runner.machine)} in ${mono(runner.zone)}`, mono(w.runner), { verbs: verb('Open') })}
				${rest ? '' : row2('From your computer', 'A shell in it, from your terminal · <a href="#" class="link">Set up a computer</a>', mono(`spin ssh ${w.name}`), { verbs: verb('Copy') })}
				${row2(`Checkout${help('Checkout')}`, `Checked out ${mono(checkout.ref)} (${mono(checkout.commit)}) into ${path(checkout.path)} ${span(checkout.minutes)} ago`)}
			</section>
			${sectionHead('Ports', listening.length + ports.published.length, '', btn('sm', 'Publish a port', '', ` aria-expanded="${state === 'port'}" aria-controls="row-port-${drafts.port.port}" data-make`))}
			<p class="intro">Publish a port to reach a service in your workspace at an HTTPS address, private to you until you change who reaches it.</p><section class="panel">
				${rowEditor({ id: `port-${drafts.port.port}`, made: true, phase: 'editing', open: state === 'port', draft: { ...drafts.port, https: false } }, kinds.port, { name: `Port ${drafts.port.port}`, sub: drafts.port.note })}
				${listening.map((p) => row2(`Port ${p}`, 'Listening, not published', '', { verbs: verb('Publish and open') })).join('')}
				${ports.published.map((p) => rowEditor({ id: `port-${p.port}`, phase: state === 'access' ? 'editing' : 'idle', open: state === 'access', confirmed: p }, kinds.port, { name: `Port ${p.port}`, sub: `${p.note} · reached by its owner alone, logged in`,
					value: copied(`<a href="#" class="link mono out">${p.port}-${w.name}${icon('external-link')}</a>`, `port ${p.port}’s address`), more: more(`port ${p.port}`) })).join('')}
			</section>
			${sectionHead('Resources')}<section class="panel">
				${row2('CPU', `Holds ${w.vcpus} vCPUs, and may borrow up to ${w.maxVcpus} vCPUs`, rest ? '' : `<span class="use">${spark(w)}<span class="said"><span><b>${now(w)}</b>/${w.vcpus} vCPUs</span></span></span>`, { verbs: verb('Edit') })}
				${row2('Memory', `Holds ${w.gb} GB`, rest ? '' : `<span class="use ok">${meter('ok', Math.round((w.usedGb / w.gb) * 100))}<span class="said"><span><b>${w.usedGb}</b>/${w.gb} GB</span></span></span>`)}
				${row2(`Disk${help('Volume')}`, `Volume ${mono(shortId(refunds.volume))} (<a href="#" class="link">Storage</a>)`, `${w.diskGb} GB`)}
				${rest ? '' : row2('Last hour', 'No traffic', '', { verbs: verb('Charts') })}
			</section>
		</div><div>
			${sectionHead('Protection')}<section class="panel">
				${row2('Machine', rest ? 'A virtual machine of its own, once it runs' : 'A virtual machine of its own, with a kernel no other workspace shares', '', { k: rest ? 'idle' : 'ok' })}
				${row2('Kernel', 'Not sealed: its size boots the plain kernel', 'Plain', { k: 'idle' })}
				${row2('Live patches', 'None: only a workspace that boots shirudo takes them', '', { k: 'idle' })}
				${row2(`Network${help('Network')}`, rest ? 'Once it runs, what its policies allow and nothing else' : `It reaches what its policies allow; everything else is refused<br>${refused.name} refused in the last hour`, mono(allows), { k: rest ? 'idle' : 'warn', verbs: verb('Change') })}
			</section>
			${sectionHead('What happened', refunds.happened.length + (rest ? 1 : 0), '', go('All of it'))}
			${log([...(rest ? [[at(refunds.putDown), `${suspended ? 'Suspended by you, with its memory' : 'Stopped by you: its disk is kept'}`]] : []), ...refunds.happened.map((e) => [at(e.minutes), e.says])])}
			${sectionHead('What it is')}<section class="panel">
				${row2('ID', 'Its id, as the CLI and the API take it', copied(mono(shortId(w.id)), 'its id'))}
				${row2('Image', 'What it was made from', mono(refunds.image))}
				${row2('Snapshot', `Taken ${span(snapshot.minutes)} ago`, copied(mono(shortId(snapshot.id)), 'its newest snapshot’s id'), { verbs: verb('Take') })}
				${rest ? '' : row2('Suspends', 'Once idle, or once it has run as long as the installation allows', 'Not in the next 10 min', { verbs: verb('Keep') })}
			</section>
		</div></div>`);
}

// Settings: who the person is here, every key that logs in as them, what their agents log in with and
// how their next workspace begins.
function settings(state) {
	const print = ({ fingerprint: f }) => `${mono(`${f.slice(0, 13)}…${f.slice(-7)}`)}`;
	const ends = ({ inMinutes: m }) => (m === undefined ? 'never runs out' : m < 12 * 60 ? `runs out in ${span(m)}` : `runs out ${day(-m, true)}`);
	const [expiring, lasting] = keys.api, [session] = keys.terminal, until = at(-expiring.inMinutes);
	const andMore = (scopes) => `${scopes[0]} and ${scopes.length - 1} more`;
	const edit = verb('Edit') + verb('Delete', true);
	const section = (id, title, n, intro, add, rows) => [id, title, `<section id="${id}">${sectionHead(title, n, '', add ? btn('sm', add) : undefined)}${intro ? `<p class="intro">${intro}</p>` : ''}<div class="panel">${rows.join('')}</div></section>`];
	const sections = [
		section('profile', 'Profile', '', '', '', [
			row2('Name', 'From your identity provider, which is where it is changed', person.name),
			row2('Email', 'Where this installation writes to you', person.email),
			row2('ID', 'What the API and the audit log call you', mono(person.id), { verbs: verb('Copy') }),
			row2('Role', 'What you may change across the installation', `${person.roles.slice(0, -1).join(', ')}, and ${person.roles.at(-1)}`)]),
		section('ssh', 'SSH keys', keys.ssh.length, 'Each logs in as you, to every workspace you own or are a guest of.', 'Add key',
			keys.ssh.map((k) => row2(k.name, `${print(k)} · added ${k.minutes < 24 * 60 ? 'today' : day(k.minutes)} · ${ends(k)}`, '', { verbs: edit }))),
		section('passkeys', 'Passkeys', keys.passkeys.length, 'A passkey proves it is you before an SSH key, another passkey or a guest is added.', 'Add a passkey',
			keys.passkeys.map((k) => row2(k.name, `added ${day(k.minutes)} · used today`, '', { verbs: edit }))),
		section('api', 'API keys', keys.api.length, `A key logs a script, a CI job or an agent in as you, with only the scopes it names. ${mono('spin login --token-stdin')} reads one.`, 'Make a key', [
			row2(expiring.name, `${mono(expiring.prefix)} · ${andMore(expiring.scopes)} · <span class="warn-t">runs out today at ${until}</span>`, '', { verbs: verb('Revoke', true) }),
			row2(lasting.name, `${mono(lasting.prefix)} · ${lasting.scopes.join(', ')} · ${ends(lasting)}`, '', { verbs: opens('Revoke', 'confirm-ci-deploy', { open: state === 'revoke', danger: true }) })
				+ `<div class="opened" id="confirm-ci-deploy"${state === 'revoke' ? '' : ' hidden'}>${rowConfirm({ id: 'ci-deploy', level: 'consequences', takes: true, verb: 'Revoke', ask: `Revoke ${lasting.name}?`, does: 'Whatever logs in with it stops at its next call, and nothing brings it back.' })}</div>`]),
		section('terminal', 'Terminal keys', keys.terminal.length, 'Keys a workspace’s Terminal tab opens for twelve hours, which need nothing of you.', '', [
			row2(session.name, `${mono(session.prefix)} · workspace:read and ${session.scopes - 1} more · made ${at(session.minutes)} · runs out today at ${at(-session.inMinutes)}`, '', { verbs: verb('Revoke', true) })]),
		section('git', 'Git', '', 'The GitHub account your workspaces clone and push with, which logging in with GitHub does not connect.', '', [
			row2('GitHub', `As ${mono(gitHub.account)} · connect again by ${day(-gitHub.inMinutes, true)}`, '', { verbs: verb('Disconnect', true) })]),
		section('subscriptions', 'Subscriptions', '', 'Your Claude subscription and ChatGPT plan, for agents in the workspaces you keep alone where no team key is given.', '',
			subscriptions.map((s) => row2(s.provider, `${s.client} · ${s.address ? `At ${mono(s.address)} · set ${span(s.minutes)} ago` : 'No plan'}`, '', { verbs: s.address ? verb('Edit') + verb('Check again') + verb('Delete', true) : verb('Edit') }))),
		section('notifications', 'Email me when a workspace of mine', '', 'Sent to the address you log in with.', '',
			notifications.map(({ name, says, on }) => row2(name, says, toggle(name, on)))),
		section('preferences', 'Your workspaces', '', 'How the next workspace you start begins.', '', [
			row2('Default shell', 'Your login shell, when the workspace’s image has it', preferences.shell, { verbs: verb('Edit') }),
			row2('Environment variables', 'Exported by every login shell, and seen by your tasks', mono(preferences.variables.join(', ')), { verbs: verb('Edit') }),
			row2('VS Code settings', 'Set on the VS Code server of each workspace', mono(preferences.vscode.join(', ')), { verbs: verb('Edit') }),
			row2('Startup Taskfile', 'Tasks run as a workspace is made, starts and stops', preferences.taskfile || '<span class="muted">None</span>', { verbs: verb('Edit') }),
			row2('Dotfiles', 'A repository of yours, cloned into each workspace you start', mono(preferences.dotfiles.replace('https://', '')), { verbs: verb('Edit') }),
			row2('A workspace per task', 'A task sent by the CLI or an API key opens its own workspace, as Start on a project always does', toggle('A workspace per task', preferences.perTask))]),
	];
	return pageHead('Your account', 'Settings', 'Who you are here, and every key that logs in as you.')
		+ spot({ eyebrow: ['warn', '1 key runs out today'], verdict: 'One API key runs out today.', ex: `<b>${expiring.name}</b> stops working at ${until}. Every other key holds.`,
			signal: ['ok', 'ok', 'ok', 'warn', 'ok'], figs: [['', keys.ssh.length, 'SSH keys'], ['', keys.passkeys.length, 'Passkey'], ['', keys.api.length, 'API keys']] })
		+ sectionHead('Needs you', 1, 'Runs out today')
		+ `<div class="cards">${card({ k: 'warn', word: 'Runs out today', t: until, title: expiring.name,
			says: `An API key with ${andMore(expiring.scopes)}. Whatever logs in with it stops at ${until}.`, foot: `${go('Make one to replace it')}${said(expiring.prefix)}` })}</div>`
		+ `<div class="with-rail"><div>${sections.map(([, , drawn]) => drawn).join('')}</div>${railOf(sections)}</div>`;
}

// The runners, in the words of their condition, and what the workspaces on one hold of it.
const [builder, hostA, hostB] = fleet;
const conditions = { degraded: ['warn', 'Degraded'], 'not-connected': ['err', 'Not connected'] };
const on = (r) => machines.filter((w) => w.runner === r.name && w.state !== 'failed').sort((a, b) => runs(b) - runs(a));
const held = (r) => on(r).filter(runs).reduce(({ vcpus, gb }, w) => ({ vcpus: vcpus + w.vcpus, gb: gb + w.gb }), { vcpus: 0, gb: 0 });
const free = builder.gb - held(builder).gb;
const heldSays = `${held(builder).vcpus} of ${builder.vcpus} vCPUs and ${held(builder).gb} of ${builder.gb} GB`;
const gone = `${mono(hostA.name)}, ${mono(hostB.name)}`;
const clockFails = `“Clock kept in time” fails: its clock may be ${builder.clockOffMs} ms off its time source.`;
const cordoned = 'it takes no new workspace, and reads Draining until Activate takes it back.';

const dollars = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

// The Overview: whether workspaces start, what stops them, worst first, and each part of the fleet. A
// problem says its cause, and what it touches and where its evidence is open under it. The workspace
// Network says is still held is one of them, since the two pages are of one moment (target/README.md's
// 8): it has its card (4), and its row's verb goes to what it attempted (5).
function overview(state) {
	const problem = ({ id, condition: [k, word], minutes, open, holds = '', evidence, impact, acts = '', under = '', ...rest }) => card({ ...rest, k, word, t: span(minutes),
		foot: `${holds && said(holds)}<span class="acts">${opens('Impact and evidence', id, { open })}${acts}</span>`,
		under: `<div class="facts" id="${id}"${open ? '' : ' hidden'}>${fact('Impact', impact)}${fact('Evidence', `<span class="links">${evidence.map((e) => `<a href="#">${e}</a>`).join('')}</span>`)}</div>${under}` });
	const check = (name, k, word, detail, act) => `<tr><td><span class="rank-name">${name}</span></td><td>${chip(k, word)}</td><td class="wrap span">${detail}</td><td><div class="actions">${act ? verb(act) : ''}</div></td></tr>`;
	const hold = kernelRefusals.find((r) => r.hold === 'held'), problems = fleet.length + 1;
	const holdCause = `1 workspace is held because its machine’s guard refused what it attempted, ${mono(hold.workspace)} since ${at(hold.minutes)}.`;
	const checks = [
		['Runners', 'warn', '1 degraded, 2 not connected', `1 takes work: ${mono(builder.name)}, degraded. <span class="warn-t">None is healthy.</span>`, 'See runners'],
		['Capacity', 'warn', 'Little room, on one runner', `<span class="use warn">${meter('warn', Math.round((held(builder).gb / builder.gb) * 100))}<span>${held(builder).gb} of ${builder.gb} GB and ${held(builder).vcpus} of ${builder.vcpus} vCPUs held. ${free} GB free, so a 16 GB workspace no longer fits.</span></span>`],
		['Held workspaces', 'warn', 'Degraded', holdCause, 'See refusals'],
		['Failed workspaces', 'ok', 'Fine', `1 failed from what ran in it: ${mono('qboot-73')}`, 'See workspaces'],
		['New workspaces', 'ok', 'Fine', 'What a new workspace is given is published, and runners take its signature. One starts where a runner has room for it.'],
		['Waiting workspaces', 'ok', 'Fine', 'No workspace waits to start.'],
		['Kernel proofs', 'ok', 'Fine', `No failed attestation among ${on(builder).filter(runs).length} running workspaces.`],
		['Runner versions', 'ok', 'Fine', mono(release)],
		['Services', 'ok', 'Fine', '<span class="muted">Database, log store, jobs, config file</span>'],
		['Cost', 'warn', `${dollars(costs.spent)} so far`, `This month is forecast to spend more than its budget. <span class="muted">${dollars(costs.forecast)} forecast of ${dollars(costs.budget)}.</span>`, 'See costs'],
	];
	return pageHead(`Administration / ${count(fleet.length, 'runner')}`, 'Overview', 'What the installation is doing, worst first. Checked 4 s ago.', refresh('Check again'))
		+ spot({ eyebrow: ['warn', `${problems} problems need you`], verdict: `Workspaces start, but only on ${mono(builder.name)}, which is degraded.`,
			ex: `Two runners are not connected, so ${strong(builder.name)} takes all the work, with ${free} GB free: a 16 GB workspace no longer fits.`,
			signal: checks.map(([, k]) => k), figs: [['warn', 1, 'Degraded'], ['err', 2, 'Not connected'], ['warn', free, 'GB free']] })
		+ sectionHead('Needs you', problems, 'Worst first')
		+ `<div class="cards">${problem({ id: 'evidence-builder', condition: conditions[builder.condition], minutes: builder.minutes, open: state === 'evidence', title: builder.name, mono: true, says: clockFails, holds: count(on(builder).length, 'workspace'),
			impact: `${on(builder).filter(runs).length} running and 1 at rest with its disk only there: ${on(builder).map((w) => mono(w.name)).join(', ')}. What runs on it may not run as it should.`,
			evidence: ['Its page', 'Its logs', 'Its traces', 'Runbook: Get a root shell on a runner'], acts: btn('sm', 'Cordon') + btn('sm', 'Drain') + btn('sm', 'Ask for a root shell') })}${problem({ id: 'evidence-gone', condition: conditions[hostA.condition], minutes: hostA.minutes, title: gone, mono: true, why: true,
			says: 'Their command streams are down: they can be told nothing, so nothing on them starts or stops until they are back.',
			impact: `No workspace is on them, and ${mono(builder.name)} is the only runner taking work: ${heldSays} are held.`,
			evidence: ['Their pages', 'Their logs', 'Runbook: A host stopped reporting'], acts: btn('sm', 'Cordon the other'),
			under: rowConfirm({ level: 'none', k: 'ok', says: `${mono(hostB.name)} is cordoned: ${cordoned}`, undo: 'Activate' }) })}${problem({ id: 'evidence-held', condition: ['warn', 'Degraded'], minutes: hold.minutes, title: 'Held workspaces', says: holdCause, holds: '1 workspace',
			impact: `Nobody can start, move or delete one until a security administrator releases it. 1 held: ${mono(hold.workspace)}.`,
			evidence: ['Runbook: Quarantine a workspace, read what it was refused, release it'] })}</div>`
		+ sectionHead('The fleet', checks.length, 'As last checked')
		+ `<section class="panel"><table class="table"><thead><tr>${['Check', 'State', 'What it is', ''].map((h) => th(h)).join('')}</tr></thead><tbody>${checks.map((c) => check(...c)).join('')}</tbody></table></section>`;
}

// Runners: the machines workspaces run on, what each holds, the root shells asked for on one, and what
// changed on them. Revoking one is irreversible and wide, so its verb waits for its name; cordoning
// one, which Activate takes back, ran at once and says so in its row.
function runners(state) {
	const revoke = { id: 'e2e-host-a', level: 'typed-name', name: hostA.name, verb: 'Revoke', ask: `Revoke ${mono(hostA.name)}?`,
		does: 'Revoke it when this machine should never connect again: it is being replaced, or it may be compromised. Its credentials are deleted and it is cut off for good. Activate does not undo this, and its capacity comes back only with a new machine.',
		touches: [['Workspaces', 'None: no workspace is on it, and no disk is only here'], ['Capacity', `${hostA.vcpus} vCPUs and ${hostA.gb} GB, for good`]],
		instead: 'To stop it taking new workspaces for a while, cordon it: Activate takes that back.', insteadVerb: 'Cordon instead', note: 'This cannot be undone.' };
	const row = (r) => {
		const [k, word] = conditions[r.condition], { vcpus, gb } = held(r), its = on(r), warns = r === builder;
		return `<tr><td class="wrap"><span class="rank-name mono">${r.name}</span> ${said('default')}<span class="why">${warns ? '“Clock kept in time” fails' : 'Runner closed its stream'}</span></td>
		<td>${stateFor(k, word, span(r.minutes))}</td>
		<td class="span"><span class="use ${warns ? 'warn' : 'ok'}">${meter(warns ? 'warn' : 'ok', Math.round((gb / r.gb) * 100))}<span class="said"><span>${vcpus}/${r.vcpus} vCPUs</span><span>${gb}/${r.gb} GB</span></span></span></td>
		<td class="num desk">${its.length}</td><td class="desk wide">${said(release)}</td><td class="desk">${said(span(r.heard))}</td>
		<td><div class="actions">${warns ? btn('sm', 'Drain') : r === hostA ? btn('sm', 'Cordon') + opens('Revoke', `confirm-${revoke.id}`, { open: state === 'revoke', danger: true }) : ''}${more(r.name)}</div></td></tr>`
		+ (its.length ? `<tr class="sub"><td colspan="7"><div class="on">${label('On it')}${its.map((w) => `<span class="${runs(w) ? 'ok' : 'idle'}">${mark(runs(w) ? 'ok' : 'idle')}${mono(w.name)}${runs(w) ? '' : said('its disk, at rest')}</span>`).join('')}</div></td></tr>` : '')
		+ (r === hostA ? `<tr class="sub" id="confirm-${revoke.id}"${state === 'revoke' ? '' : ' hidden'}><td colspan="7">${rowConfirm(revoke)}</td></tr>` : '')
		+ (r.cordoned ? `<tr class="sub"><td colspan="7">${rowConfirm({ level: 'none', k: 'ok', says: `Cordoned: ${cordoned}`, undo: 'Activate' })}</td></tr>` : '');
	};
	const event = {
		'check-failed': () => `<span class="err-t">Runner check failed</span><span class="muted">: its clock may be ${builder.clockOffMs} ms off its time source</span>`,
		drained: (e) => `Runner drained by ${mono(e.by)}<span class="muted">: it takes no new workspace</span>`,
		disconnected: () => '<span class="err-t">Runner disconnected</span><span class="muted">: its command stream closed</span>',
		registered: () => `Runner registered<span class="muted">: on release ${mono(release)}</span>`,
	};
	return pageHead(`Administration / ${count(fleet.length, 'runner')}`, 'Runners', 'The machines workspaces run on, and what each holds.', refresh() + btn('primary', `${icon('plus')}Add a runner`, 'n'))
		+ tabs([['Runners', fleet.length], ['Registration tokens', 0], ['Versions']], 'Runners')
		+ spot({ eyebrow: ['warn', `${fleet.length} runners need you`], verdict: `Only ${mono(builder.name)} takes work, and it is degraded.`,
			ex: `The other two are not connected, and ${strong(hostB.name)} is cordoned. ${strong(builder.name)} holds ${heldSays}: ${free} GB free.`, figs: [['warn', 1, 'Degraded'], ['err', 2, 'Not connected'], ['', on(builder).length, 'Workspaces']] })
		+ sectionHead('Needs you', fleet.length, 'Worst first')
		+ `<div class="cards">${card({ k: 'warn', word: 'Degraded', t: span(builder.minutes), title: builder.name, mono: true, says: `${clockFails} It is the only runner taking work.`,
			foot: `${said(`${on(builder).length} workspaces`)}<span class="acts">${more(builder.name)}${btn('sm', 'Drain')}</span>` })}${card({ k: 'err', word: 'Not connected', t: span(hostA.minutes), title: gone, mono: true, why: true,
			says: `Their command streams closed at ${at(hostA.minutes)}, so they can be told nothing. No workspace is on them, and ${mono(hostB.name)} is cordoned.`, foot: `${said('0 workspaces')}<span class="acts">${btn('sm', 'Cordon the other')}</span>` })}</div>`
		+ sectionHead('All runners', fleet.length, 'Worst first')
		+ `<section class="panel"><table class="table"><thead><tr>${th('Runner')}${th('State, for')}${th('Held')}${th('Workspaces', 'num')}${th('Version', 'wide')}${th('Heard from')}${th('')}</tr></thead><tbody>${fleet.map(row).join('')}</tbody></table></section>`
		+ sectionHead('Root shells', shells.length) + '<p class="intro">Every runner’s root shells, with what each recorded, kept after its runner is removed.</p>'
		+ `<section class="panel"><table class="table"><thead><tr>${th('Runner')}${th('Asked by')}${th('State')}${th('Reason')}${th('Minutes', 'num')}${th('When')}${th('')}</tr></thead><tbody>${shells.map((s) => `<tr>
			<td>${mono(s.runner || s.id)}${s.runner ? '' : '<span class="why">removed</span>'}</td><td>${s.by}<span class="why">approved by ${s.approvedBy}</span></td>
			<td class="wrap"><span class="st idle">${mark('idle')}Ended</span><span class="why">${s.incident ? 'an incident’s · ' : ''}runner retired</span></td><td class="wrap span">${s.reason}</td><td class="num desk">${s.forMinutes}</td><td class="desk">${span(s.minutes)} ago</td>
			<td><div class="actions">${verb('Play')}${verb('Download')}</div></td></tr>`).join('')}</tbody></table></section>`
		+ sectionHead('What changed', runnerEvents.length, '', go('What happened'))
		+ log(runnerEvents.map((e) => [at(e.minutes, true), e.runner, event[e.kind](e)]));
}

// What was attempted and a kernel refused, by the reason its protection gives.
const attempts = {
	daemon_connect: 'An agent tried to use the workspace’s container daemon, which acts as root',
	device_rebind: 'A program tried to take a device from its driver, or to give it another',
	file_ioctl: 'An agent tried to type into a terminal in its person’s place',
};

// Network: the installation's policies, each a row whose editor opens in it, and a new one at the top
// of the list; what every workspace reaches; what the runners refused; and what the kernels of
// workspaces' machines did. A policy is applied once every runner that is connected runs it as it is
// declared. Its views are the phases of the edit of github beside a draft row and a draft closed, and
// nothing edited, with diagnostics saved a moment ago.
//
// What was refused is a table under the filters that say what it counts, each a select of the console's
// own (target/README.md's 22). A workspace still held has its state's chip (10) and its row's one verb,
// which goes to what releases it (5); one that never was, or was released, asks nothing and is said in
// words. What was attempted is said whole, in as many lines as it takes (8).
function network(state) {
	const rest = state === 'waiting', phase = state === 'open' ? 'editing' : state;
	const { npm, githubRefused, githubSavedSince: theirs, web } = drafts;
	const under = (p) => machines.filter((w) => w.policies.includes(p.name)).length;
	const edits = rest ? {} : {
		github: { phase, open: true, draft: phase === 'failed' ? githubRefused : drafts.github, errors: githubRefused.refused.map(({ field, ...e }) => ({ key: field, ...e })), server: { by: theirs.by, at: at(theirs.minutes), values: theirs } },
		web: { phase: 'editing', open: false, draft: web },
	};
	const waits = (p) => rest && p.name === 'diagnostics', waiting = policies.filter(waits);
	const rule = ({ destinations, ports }) => `${ports.map(mono).join(', ')} ${destinations.length ? `to ${destinations.map(mono).join(', ')}` : 'at every address'}`;
	const row = (p) => (p.builtIn ? row2(mono(p.name), 'Reaches nothing past the workspace’s own namespace. Every runner has it, and it cannot be changed.', said('every runner'))
		: rowEditor({ id: p.name, phase: 'idle', open: false, confirmed: p, ...edits[p.name] }, kinds.policy, { name: p.name, mono: true,
			sub: `${rule(p)} · ${p.installationDefault ? 'The default · ' : ''}${under(p) ? count(under(p), 'workspace') : 'No workspace runs under it'}`, value: waits(p) ? chip('warn', 'Not applied yet') : chip('ok', 'Applied'), more: more(p.name) }));
	const kindSays = { lookup: 'Lookup' };
	const holdSays = { held: chip('err', 'Held'), released: '<span class="muted">Released</span>' };
	const refusedRow = ({ workspace, owner, prebuildOf, minutes, hold, reasons }) => `<tr><td><span class="rank-name mono">${workspace}</span><span class="why">${owner ?? `prebuild of ${prebuildOf}`}</span></td>
		<td class="wrap span"><span class="muted">${reasons.length > 1 ? `${reasons.length} reasons, most often: ` : ''}${attempts[reasons[0].reason]}</span></td>
		<td class="num desk">${reasons.reduce((n, r) => n + r.count, 0).toLocaleString('en-US')}</td><td${hold ? '' : ' class="desk"'}>${holdSays[hold] ?? '<span class="muted">No</span>'}</td>
		<td class="wide">${said(`${day(minutes, true)}, ${at(minutes)}`)}</td><td><div class="actions">${hold === 'held' ? verb('Review hold') : ''}</div></td></tr>`;
	return pageHead(`Administration / ${count(policies.length, 'policy', 'policies')}`, 'Network', 'What a workspace may reach. A workspace’s policies add up, and everything else is refused.', btn('primary', `${icon('plus')}New policy`, 'n', ` aria-expanded="${!rest}" aria-controls="row-npm" data-make`))
		+ spot({ ...(rest ? { eyebrow: ['warn', `${waiting.length} policy not applied yet`], verdict: `${mono(waiting[0].name)} is saved, and not applied yet.` } : { eyebrow: ['ok', `${policies.length} policies applied`], verdict: 'Every policy is applied.' }),
			ex: `${strong(builder.name)} ${rest ? 'takes it on its next heartbeat' : 'runs each as declared'}. ${strong(hostA.name)} and ${strong(hostB.name)} are not connected: what they enforce is known when they are back.`,
			signal: policies.map((p) => (waits(p) ? 'warn' : 'ok')), figs: [['ok', policies.length - waiting.length, 'Applied'], [rest ? 'warn' : 'idle', waiting.length, 'Not applied yet'], ['', `1 of ${fleet.length}`, 'Runners connected']] })
		+ sectionHead('Policies', policies.length) + '<p class="intro">A rule lets a workspace reach destinations on ports, a name opening only the address the workspace’s own lookup got.</p>'
		+ `<section class="panel">${rowEditor({ id: npm.name, made: true, phase: 'editing', open: !rest, draft: npm }, kinds.policy, { name: npm.name, mono: true, sub: '' })}${policies.map(row).join('')}</section>`
		+ sectionHead('Every workspace', '', '', btn('sm', 'Add a site')) + '<p class="intro">What a workspace reaches where its team, its project and its owner say nothing; none of them undoes a block.</p>'
		+ `<section class="panel">${row2('Network policies', 'What a workspace reaches where it has no policies of its own', mono(policies.find((p) => p.installationDefault).name), { verbs: verb('Edit') })}${blockedSites.map((s) => row2(mono(s), '', 'Blocked', { verbs: verb('Take back') })).join('')}</section>`
		+ sectionHead('Refused and brokered', refusals.length) + '<p class="intro">Each name the runners refused and each request they brokered, across workspaces, by who asked.</p>'
		+ `<section class="panel"><div class="tools"><div>${filterOf('Window', 'Last 24 hours', 'Last hour', 'Last 7 days')}</div></div><table class="table"><thead><tr>${th('Name')}${th('By')}${th('Outcome')}${th('Lines', 'num')}${th('Workspaces')}</tr></thead><tbody>${refusals.map((r) => `<tr><td>${mono(r.name)} <span class="muted">${kindSays[r.kind]}</span></td><td>${r.by}</td><td><span class="err-t">refused</span></td><td class="num desk">${r.count}</td><td>${mono(r.workspace)}</td></tr>`).join('')}</tbody></table></section>`
		+ sectionHead('Refused by kernel protection', kernelRefusals.length) + '<p class="intro">What workspaces attempted and their machines’ kernels refused: those still held first, then the most refused. Reported since keeps what was reported from then on, each count still of a workspace’s whole boot.</p>'
		+ `<section class="panel"><div class="tools"><div>${filterOf('Reported since', 'Any time', 'The last 7 days', 'The last 24 hours', 'The last hour')}${filterOf('Added up by', 'Workspace', 'Reason', 'Source', 'Owner')}</div></div>
			<table class="table"><thead><tr>${th('Workspace')}${th('Attempted')}${th('Times in those boots', 'num')}${th('Held')}${th('Last reported', 'wide')}${th('')}</tr></thead><tbody>${kernelRefusals.map(refusedRow).join('')}</tbody></table></section>`;
}

// What a kernel refused, by the reason its protection gives: what was tried and what usually causes it,
// as spin's internal/words/words.json has them.
const ownIds = 'It ran as a user ID from 61000 to 61999, which Spinbox keeps for itself.';
const tried = {
	ptrace_access_check: ['A program tried to take control of Spinbox’s own process in the workspace, or to read its memory', 'A debugger or strace does this where it attaches to that process.'],
	socket_create: ['A program tried to open a socket to the workspace’s runner, or one that reads raw network traffic', ownIds],
	daemon_connect: ['A program tried to use the workspace’s container daemon, which acts as root', ownIds],
	device_rebind: ['A program tried to take a device from its driver, or to give it another', 'It opened a file under /sys that binds, removes or finds again a device, to write to it.'],
};
const often = (n) => (n === 1 ? 'once' : `${n.toLocaleString('en-US')} times`);

// Kernel protection, a proposal (spin-stack/spin#4450's step 3): one page for what a security
// administrator does, in the order of how often. What is held and waits for them, each a card whose
// Review opens under the cards; whether every workspace is covered; what was refused of late; and the
// policies and the publishers their rules come from. Nothing in it is filled but the verb of an open
// release, since what the page is for is a decision and making a policy is rare. The day is quiet where
// nothing is held and every kernel that runs is proved: what is fine is then counted, and said as fine.
function kernelPage(state) {
	const quiet = state === 'quiet';
	const all = kernel.workspaces.map(({ quiet: then, ...w }) => (quiet ? { ...w, ...then } : w)).sort((a, b) => (quiet ? !a.proof - !b.proof || a.name.localeCompare(b.name) : 0)), holds = quiet ? [] : kernel.holds;
	const sealed = all.filter((w) => w.kernel === 'sealed'), plain = all.filter((w) => w.kernel === 'plain'), waiting = all.filter((w) => w.waits);
	const proved = sealed.filter((w) => w.proof === 'holds'), unproved = sealed.filter((w) => w.proof && w.proof !== 'holds'), resting = sealed.filter((w) => !w.proof), failed = unproved.filter((w) => w.proof === 'failed');
	const id = (h) => `release-${h.workspace}`;

	// A release: what it was refused, each with what usually causes it, then its owner's word, then why.
	const release = (h) => {
		const first = h.refused.find((r) => r.holds === 'for');
		const evidence = `<table class="table evidence"><thead><tr>${['What it was refused', 'How often', 'Last tried by', 'Reported', 'What it did'].map((t) => th(t)).join('')}</tr></thead><tbody>${h.refused.map((r) => `<tr>
			<td class="wrap span"><b>${tried[r.reason][0]}</b><span class="why">Usually: ${tried[r.reason][1][0].toLowerCase()}${tried[r.reason][1].slice(1)}</span></td><td>${often(r.count)}</td><td>${r.by ?? '<span class="muted">Caller not kept</span>'}</td><td>${said(`at ${at(r.minutes)}`)}</td>
			<td>${{ for: chip('err', 'Holds it'), too: chip('err', 'Holds it too') }[r.holds] ?? '<span class="muted">Holds nothing</span>'}</td></tr>`).join('')}</tbody></table>
			<div>${opens('Details', `${id(h)}-details`)}<section class="disclosure" id="${id(h)}-details" aria-label="Details" hidden><p>${h.refused.map((r) => mono(`${r.source}: ${r.reason}`)).join(', ')}. The counts are of whole boots of its machine.</p></section></div>
			${h.asks ? `<div class="word"><span class="muted">${h.owner} asks for it back, at ${at(h.asks.minutes)}:</span><q>${h.asks.says}</q><span class="muted">Their word, and not proof: compare it with what was refused.</span></div>` : '<p class="muted">Its owner has not asked for it back.</p>'}`;
		return rowConfirm({ id: id(h), level: 'consequences', verb: 'Release', ask: `Release ${mono(h.workspace)}?`, evidence,
			does: first ? `Held since ${at(h.minutes)}, for the first refusal below. It was stopped, and its disk is kept: waiting loses nothing more.` : `${h.by} holds it since ${at(h.minutes)}: “${h.why}” Its disk is kept: waiting loses nothing more.`,
			touches: [['Held before', 'Never'], ['If you release', 'It stays stopped with its disk as it is now, and its owner can start, move and delete it again'], ['If you doubt', `Cancel: it stays held. ${go('Runbook: a held workspace')}`]],
			reason: { label: 'Why you release it', value: first ? 'Called its owner: strace by hand, and the socket a test' : '', hint: 'Needed. The audit log keeps it with your name, and its owner reads it.' } });
	};
	const needs = [
		...holds.map((h, i) => card({ k: 'err', word: h.by ? 'Held by an administrator' : 'Held for a refusal', t: span(h.minutes), title: h.workspace, mono: true,
			says: h.by ? `${h.by} holds it: “${h.why}”<span class="then">Its owner has not asked for it back.</span>`
				: `${tried[h.refused[0].reason][0]}, ${often(h.refused[0].count)}.<span class="word"><span>Its owner asks for it back, ${span(h.asks.minutes)} ago:</span><q>${h.asks.says}</q></span>`,
			foot: `${said(h.owner)}<span class="acts">${btn('sm', 'Review', '', ` aria-expanded="${state === 'release' && i === 0}" aria-controls="confirm-${id(h)}"`)}</span>` })
			+ `<div class="asked" id="confirm-${id(h)}" style="--card:${i}"${state === 'release' && i === 0 ? '' : ' hidden'}>${release(h)}</div>`),
		...failed.map((w) => card({ k: 'err', word: 'Not proved', t: span(w.proved), title: w.name, mono: true, says: `${w.failure} Its agents are stopped until it does, and the rest of it works.<span class="then">A restart by its owner asks for a new proof.</span>`, foot: `${said(w.owner)}${go('See it in Coverage')}` })),
	];

	const proofOf = (w) => {
		if (w.kernel === 'plain') return `<span class="muted">Cannot be proved</span><span class="why">It refuses less, and nothing of how its traffic leaves</span>`;
		if (!w.proof) return `${chip('idle', w.held ? 'Held' : 'Not running')}<span class="why">Proved once it runs</span>`;
		return { holds: `${chip('ok', 'Proved')}<span class="why">${span(w.proved)} ago</span>`, failed: `${chip('err', 'Not proved')}<span class="why">${w.failure}</span>`,
			stale: `${chip('warn', 'Not proved')}<span class="why">Last proved ${span(w.proved)} ago, and not since</span>`, yet: `${chip('warn', 'Not proved')}<span class="why">Not asked yet: it started ${span(w.proved)} ago</span>` }[w.proof];
	};
	const covered = (w) => `<tr><td><span class="rank-name mono">${w.name}</span><span class="why">${w.owner}</span></td><td>${w.kernel === 'sealed' ? 'Sealed' : '<b>Plain</b>'}</td><td class="wrap span proof">${proofOf(w)}</td>
		<td class="wrap span${w.policies.length ? '' : ' desk'}">${w.policies.length ? w.policies.map((p) => `${mono(p)}${p === w.waits ? ' <span class="warn-t">waits to load</span>' : ''}`).join(', ') : `<span class="muted">${w.kernel === 'plain' ? 'Takes none' : 'None'}</span>`}</td><td><div class="actions">${more(w.name)}</div></td></tr>`;
	const shown = quiet ? 4 : 6, rest = all.slice(shown), filters = [['All', all.length], ...(quiet ? [[`${mark('ok')}Proved`, proved.length], [`${mark('idle')}Not running`, resting.length]] : [[`${mark('warn')}Not proved`, unproved.length], ['Plain', plain.length], ['Policy waits to load', waiting.length]])];
	const fold = and([`${rest.filter((w) => w.proof === 'holds').length} proved`, `${rest.filter((w) => !w.proof).length} not running`]);

	const refused = kernelRefusals.filter((r) => r.minutes <= 24 * 60 && (!quiet || r.prebuildOf));
	const refusedRow = ({ workspace, owner, prebuildOf, minutes, hold, reasons }) => {
		const why = kernel.holds.find((h) => h.workspace === workspace)?.refused.find((r) => r.holds === 'for')?.reason ?? reasons[0].reason;
		return `<tr><td><span class="rank-name mono">${workspace}</span><span class="why">${owner ?? `prebuild of ${prebuildOf}`}</span></td>
			<td class="wrap span">${tried[why][0]}${reasons.length > 1 ? `<span class="why">and ${count(reasons.length - 1, 'other reason')}</span>` : ''}</td>
			<td class="num desk">${reasons.reduce((n, r) => n + r.count, 0).toLocaleString('en-US')}</td><td${hold === 'held' ? '' : ' class="desk"'}>${hold === 'held' ? chip('err', 'Held') : '<span class="muted">No</span>'}</td><td class="desk">${said(`${span(minutes)} ago`)}</td></tr>`;
	};

	const policy = (p) => {
		const its = all.filter((w) => w.policies.includes(p.name)), late = its.filter((w) => w.waits === p.name).length;
		return rowEditor({ id: `kernel-${p.name}`, phase: 'idle', open: false, confirmed: { ...p, ...Object.fromEntries(kernel.rules.map((r) => [r.name, p.rules.includes(r.name)])) } }, kinds.kernelPolicy, { name: p.name, mono: true,
			sub: `${p.says} · ${count(p.rules.length, 'rule')}, ${p.rules.map(mono).join(', ')} · ${p.sizes.length ? `New ${and(p.sizes)} workspaces start with it` : 'No size starts with it'}`,
			value: late ? chip('warn', `Waits to load in ${late} of ${its.length}`) : chip('ok', `Loaded in ${its.length} of ${its.length}`), more: more(p.name) });
	};
	const fresh = { id: 'kernel-new', made: true, phase: 'editing', open: false, draft: { name: '', says: '' } };
	return pageHead(`Administration / ${count(all.length, 'workspace')}`, 'Kernel protection', 'Which workspaces are held, which are covered, and what their kernels refused.', refresh())
		+ (quiet ? spot({ eyebrow: ['ok', 'Nothing needs you'], verdict: 'Nothing is held, and every kernel that runs is proved.',
			ex: `The last round of proofs was at ${at(kernel.round)}, and the next is within 5 min. What was refused in the last day holds no workspace.`,
			signal: all.map((w) => (w.proof ? 'ok' : 'idle')), figs: [['ok', proved.length, 'Proved'], ['idle', resting.length, 'Not running'], ['', `${sealed.length} of ${all.length}`, 'Sealed']] })
			: spot({ eyebrow: ['err', `${needs.length} workspaces need you`], verdict: 'Two workspaces are held until you decide.',
				ex: `The owner of ${strong(holds[0].workspace)} asks for it back. ${strong(failed[0].name)} gave no proof of its kernel, so its agents are stopped.`,
				signal: all.map((w) => (w.held || w.proof === 'failed' ? 'err' : w.proof === 'holds' ? 'ok' : w.proof ? 'warn' : 'idle')).sort((a, b) => ['err', 'warn', 'ok', 'idle'].indexOf(a) - ['err', 'warn', 'ok', 'idle'].indexOf(b)),
				figs: [['err', holds.length, 'Held'], ['warn', unproved.length, 'Not proved'], ['', `${sealed.length} of ${all.length}`, 'Sealed']] }))
		+ (quiet ? '' : sectionHead('Needs you', needs.length, 'Held first') + `<div class="cards" style="--cards:${Math.min(3, needs.length)}">${needs.join('')}</div>`)
		+ sectionHead('Coverage', all.length, quiet ? 'Running first' : 'Not covered first') + '<p class="intro">A Sealed workspace proves every 5 minutes which kernel it runs. A Plain one cannot, and still refuses control of Spinbox’s own process.</p>'
		+ `<section class="panel"><div class="tools"><div class="seg" role="group" aria-label="Filter coverage">${filters.map(([w, n], i) => `<button aria-pressed="${i === 0}">${w} ${label(n)}</button>`).join('')}</div>${finds('Filter coverage', 'Name or owner')}</div>
			<table class="table"><thead><tr>${th('Workspace')}${th('Kernel')}${th('Proof')}${th('Kernel policies')}${th('')}</tr></thead><tbody>${all.slice(0, shown).map(covered).join('')}</tbody></table>
			<button class="fold">${icon('chevron-down')}Show ${rest.length} more: ${fold}</button></section>`
		+ sectionHead('Refused', refused.length, quiet ? '' : 'Held first') + '<p class="intro">What programs tried and a kernel refused. Each count is of whole boots of the workspace, and not of the last day alone.</p>'
		+ `<section class="panel"><div class="tools"><div>${filterOf('Reported since', 'The last 24 hours', 'The last hour', 'The last 7 days', 'Any time')}${filterOf('Added up by', 'Workspace', 'Reason', 'Owner')}</div></div>
			<table class="table"><thead><tr>${th('Workspace')}${th('What was tried')}${th('Times in those boots', 'num')}${th('Held for it')}${th('Last reported')}</tr></thead><tbody>${refused.map(refusedRow).join('')}</tbody></table></section>`
		+ sectionHead('Kernel policies', kernel.policies.length, '', btn('sm', `${icon('plus')}New policy`, '', ` aria-expanded="false" aria-controls="row-${fresh.id}" data-make`)) + '<p class="intro">More rules for Sealed workspaces, beyond what each refuses already. What a policy refuses is not listed above yet.</p>'
		+ `<section class="panel">${rowEditor(fresh, kinds.kernelPolicy, { name: 'New policy', sub: '' })}${kernel.policies.map(policy).join('')}</section>`
		+ sectionHead('Publishers', kernel.publishers.length, '', btn('sm', 'Add a publisher')) + '<p class="intro">Where rules that Spinbox does not carry come from, each held to the certificates it signs with.</p>'
		+ `<section class="panel">${kernel.publishers.map((p) => row2(mono(p.name), `${path(p.address)} · ${count(p.signers, 'signer')} · ${p.pulled}, approved by ${p.by}`, '', { verbs: `${verb('Packages')}${verb('Edit')}${more(p.name)}` })).join('')}</section>`;
}

// A new project, a page of its own: the team it is in, the repository, its name, its workspaces and its
// prebuilds, and what Create makes. Its views are the draft open and the draft the server refused.
function projectNew(state) {
	const failed = state === 'failed';
	const { projectRefused, project: typed } = drafts;
	const sizes = [`${size.name} · ${size.vcpus} vCPUs, ${size.gb} GB`, 'build · 8 vCPUs, 16 GB'];
	const byDefault = `The installation’s default: ${policies.find((p) => p.installationDefault).name}`;
	const e = { id: 'project', made: true, phase: failed ? 'failed' : 'editing', draft: { ...typed, ...(failed && projectRefused), team: 'Your personal team', size: sizes[0], network: byDefault }, errors: projectRefused.refused.map(({ field, says }) => ({ key: field, says })) };
	return formPage(e, {
		kind: kinds.project, back: 'Projects', eyebrow: 'Teams / a project', title: 'New project',
		line: 'The repository and the workspace that opens it. A private repository is cloned with the owner’s own GitHub account, which no workspace’s disk holds.',
		kept: 'This draft lasts while you move in the console. A reload discards it.',
		sections: [
			['team', 'Team', 'Its members and the members of the teams below it see it and open workspaces of it; its team’s admins change it.', [{ key: 'team', label: 'Team', kind: 'select', options: ['Your personal team', ...teams.slice(0, 2).map((t) => t.name)] }]],
			['repository', 'Repository', '', [[{ key: 'repository', label: 'Repository', mono: true, hint: 'Such as https://github.com/org/repo.' }, { key: 'ref', label: 'Branch or tag', mono: true, hint: 'What a workspace opens at when none is given.' }],
				{ html: `<p class="hint">Or pick one of yours on GitHub, private ones included. ${verb('Pick a repository')}</p>` },
				{ key: 'others', label: 'Other repositories', mono: true, hint: 'Where an agent in its workspaces also pushes and opens pull requests, separated by commas, or none for the repository alone.' }]],
			['name', 'Name', '', [[{ key: 'name', label: 'Name', hint: 'What the console calls it.' }, { key: 'slug', label: 'Slug', mono: true, hint: `What it is named by: <code>spin workspace create ${mono('--project')} ${typed.slug}</code>.` }]]],
			['workspaces', 'Its workspaces', 'What a workspace of this project is made with, unless its create names another.', [
				[{ key: 'size', label: 'Size', kind: 'select', options: sizes }, { key: 'network', label: 'Network policy', kind: 'select', hint: 'What a workspace of this project may reach beyond the installation.', options: [byDefault, ...policies.map((p) => p.name)] }],
				{ html: `<div><p class="hint">A workspace reaches nothing its policy does not allow. ${opens('What a network policy is', 'what-a-policy-is')}</p>${disclosure('what-a-policy-is', 'What a network policy is', `<p>What the runners let this project’s workspaces reach: names, addresses and ports, allowed, and nothing else. ${mono('offline')} allows nothing past the installation. A workspace that cannot reach its repository fails on every boot, so a project on ${mono('github.com')} needs a policy that allows it.</p>`)}</div>` },
				{ fold: 'More options', says: 'Its disk image is the installation’s default.', open: failed, rows: [{ key: 'image', label: 'Disk image', kind: 'select', options: ['The installation’s default', refunds.image] }] }]],
			['prebuilds', 'Prebuilds', 'A ref built ahead each time it moves, so a workspace opened at it starts with its code and create tasks done. Builds run in its team, as no person, and clone with nobody’s GitHub account.', [
				{ key: 'prebuilds', label: 'Prebuilt refs', mono: true, hint: 'Branches or tags separated by commas, or none for no prebuild.' },
				[{ key: 'keep', label: 'Kept per ref', kind: 'number', min: 1, max: 16, mono: true, hint: '1 to 16.' }, { key: 'every', label: 'Rebuilt from the image every', kind: 'number', min: 1, max: 64, mono: true, hint: '1 to 64 prebuilds of a ref.' }]]],
		],
		summary: (v) => ({ eyebrow: ['idle', 'Not created yet'], verdict: `${mono(v.slug)}, in your personal team.`,
			ex: `Its workspaces open ${mono(v.repository.replace('https://', ''))} at ${mono(v.ref)}, under ${strong(policies.find((p) => p.installationDefault).name)}, from a prebuild made each time ${strong(v.prebuilds)} moves.`,
			figs: [['', size.vcpus, 'vCPUs each'], ['', size.gb, 'GB each']] }),
	});
}

// A publisher's registry, a page of its own: whose kernel patches this installation loads, each
// certificate beside the fingerprint its publisher stated, which the control plane holds it to.
function registryNew() {
	const { registry: typed } = drafts;
	const certificate = (key, name, hint) => [{ key, label: name, kind: 'file', hint }, { key: `${key}Print`, label: 'Its fingerprint', mono: true, placeholder: '64 hex digits', hint: 'What the publisher stated, and not what the file says.' }];
	return formPage({ id: 'registry', made: true, phase: 'editing', draft: typed }, {
		kind: kinds.registry, back: 'Upatches', eyebrow: 'Upatches / a registry', title: 'New registry',
		line: 'A publisher’s kernel patches, beyond the release’s own. What is pinned here decides whose code a workspace’s kernel loads.',
		kept: 'This draft lasts while you move in the console. A reload discards it.',
		sections: [
			['registry', 'Registry', '', [[{ key: 'name', label: 'Name', hint: 'What this installation calls it: lower-case letters, digits and dashes.' }, { key: 'address', label: 'Address', mono: true, hint: 'As the publisher gives it.' }]]],
			['certificates', 'Certificates', 'A package signed by any other key is refused.', [certificate('index', 'Index certificate', 'The publisher signs its list of packages with it.'), certificate('signer', 'Package signer', 'It signs the packages themselves.'), { html: `<span>${verb('Add a signer')}</span>` }]],
			['credential', 'Pull credential', '', [{ key: 'credential', label: 'Credential', kind: 'select', hint: 'Kept sealed: nobody reads it back, here or anywhere else.', options: ['None, it answers anybody', 'A username and password', 'A token'] }]],
		],
		summary: (v) => ({ eyebrow: ['idle', 'Not created yet'], verdict: `${mono(v.name)} waits for its two certificates.`,
			ex: `Once both are chosen, a workspace whose policy names ${strong(v.name)} may load what its one signer signed, and no other package.`,
			figs: [['', 0, 'Certificates'], ['', 1, 'Signer']] }),
	});
}

// Jobs: what the leading control plane runs on a schedule, failing first, then running, then not run
// yet. Running one now has effects, so its confirmation says what it does and what it touches, under
// its row.
function jobs(state) {
	const outcome = { o: 'ok', x: 'err', r: 'idle going' };
	const strip = (s) => (s ? `<span class="runs" role="img" aria-label="Its last 16 runs: ${s.includes('x') ? `${s.split('x').length - 1} failed` : 'none failed'}">${[...s].map((c) => mark(outcome[c])).join('')}</span>` : '<span class="muted">None yet</span>');
	const status = (j) => ({ x: ['err', 'Failed'], r: ['ok', 'Running'], o: ['ok', 'Succeeded'] }[j.runs.at(-1)] ?? ['idle', 'Not run yet']);
	const says = (j) => (j.failure ? `Failed its last 2 runs: ${j.failure}.` : j.usually ? `Running now; it usually takes ${j.usually} s.` : j.runs ? `${j.did}.` : `Due daily at ${at(-j.inMinutes)}.`);
	const failing = jobList.find((j) => j.failure), due = jobList.find((j) => !j.runs);
	const ask = { id: 'storage-collection', level: 'consequences', verb: 'Run now', ask: 'Run storage collection now?',
		does: 'It deletes what the store holds that no disk, snapshot or prebuild needs any more. It runs once now, beside its schedule, for the whole installation.',
		touches: [['The store', '312 objects, 1.1 GB, that nothing holds'], ['Workspaces', 'None: what a workspace holds is kept']], note: 'The run is recorded in the audit log.' };
	const row = (j) => {
		const asks = j.title === 'Storage collection';
		return `<tr><td>${stateFor(...status(j), j.runs ? span(j.minutes) : `in ${span(j.inMinutes)}`)}</td>
		<td class="wrap span"><span class="rank-name">${j.title}</span><span class="why">${says(j)}</span></td><td class="desk">${strip(j.runs)}</td>
		<td><div class="actions">${j.failure ? btn('sm', 'Run again') : j.usually ? '' : asks ? opens('Run now', `confirm-${ask.id}`, { open: state === 'run' }) : verb('Run now')}</div></td></tr>`
		+ (asks ? `<tr class="sub" id="confirm-${ask.id}"${state === 'run' ? '' : ' hidden'}><td colspan="4">${rowConfirm(ask)}</td></tr>` : '');
	};
	return pageHead(`What happened / ${jobList.length} jobs`, 'Jobs', 'What the leading control plane runs on a schedule, what needs somebody first.', refresh())
		+ spot({ eyebrow: ['err', '1 job failing'], verdict: `${failing.title} failed its last 2 runs.`,
			ex: `Every other job’s last run succeeded, and Prebuilds is running now. ${due.title} has not run yet: it is due at ${at(-due.inMinutes)}.`,
			signal: jobList.map((j) => status(j)[0]), figs: [['err', 1, 'Failing'], ['ok', jobList.filter((j) => status(j)[0] === 'ok').length, 'Succeeded'], ['idle', 1, 'Not run yet']] })
		+ sectionHead('Needs you', 1, 'Failing first')
		+ `<div class="cards">${card({ k: 'err', word: 'Failed', t: span(failing.minutes), title: failing.title, says: `${failing.failure}. Its last 2 runs failed.`, why: true,
			foot: `${said(`daily, next in ${span(failing.inMinutes)}`)}<span class="acts">${btn('sm', 'Run again')}</span>` })}</div>`
		+ sectionHead('All jobs', jobList.length, 'Failing first')
		+ `<section class="panel"><table class="table"><thead><tr>${th('Status')}${th('Job')}${th('Last 16 runs', 'desk')}${th('')}</tr></thead><tbody>${jobList.map(row).join('')}</tbody></table></section>`;
}

// Logs: what the installation's services wrote, newest first, and a search of it. How a search is
// written opens under the search, and the query and what it found stay where they are.
function logs(state) {
	const term = (q, says) => `<dt><code>${q}</code></dt><dd>${says}</dd>`;
	const help = disclosure('syntax', 'Search syntax', `<p>A query is terms joined by <code>AND</code>, <code>OR</code> and <code>NOT</code>, each <code>field:value</code>. Words with no field are searched in <code>body.message</code>. The window is the time: a query narrows it and never widens it.</p>
		<div class="help-cols">
			<div>${label('Examples')}<dl>${term('service_name:spin-*', 'What begins with it')}${term('severity_number:[13 TO 17]', 'A range, warn to error')}${term('NOT service_name:spin-runner', 'All but it')}${term('attributes.error:*', 'Where it is set')}</dl></div>
			<div>${label('Fields')}<dl>${term('service_name', 'spin-controlplane, spin-runner, spin-proxy')}${term('severity_text', 'debug, info, warn, error, fatal')}${term('attributes.host_id', 'A runner, by its id')}${term('trace_id', 'One request, in hex')}</dl></div>
			<div>${label('What trips people up')}<dl>${term('severity_text:ERROR', 'Finds nothing: values are lower-case')}${term('timeout dial', 'Two terms with nothing between them are an OR')}</dl></div>
		</div>`, state === 'syntax');
	const { newest } = written, { service } = newest.find((r) => r.level === 'error');
	const query = `severity_text:error AND service_name:${service}`, searched = state === 'syntax', aDay = state === 'day';
	const { counts, minutes, step, top, read } = aDay ? { counts: written.day, minutes: 30, step: '30m', top: 900, read: 24 } : { counts: written.hour, minutes: 1, step: '1m', top: searched ? 2 : 30 };
	const names = ['fatal', 'error', 'warn', 'info', 'debug', 'none'].filter((l) => counts[l]);
	const total = (l) => Object.values(counts[l] ?? {}).reduce((a, b) => a + b, 0), figure = (n) => n.toLocaleString('en-US');
	const shown = searched ? ['error'] : names, places = counts.info.length, whole = places * minutes;
	const all = figure(shown.reduce((sum, l) => sum + total(l), 0)), records = figure(names.reduce((sum, l) => sum + total(l), 0));
	const found = searched ? newest.filter((r) => r.level === 'error') : newest;
	const level = { error: 'err', warn: 'warn', info: 'idle small' }, named = (l) => (l === 'none' ? 'no level' : l);
	const frequency = `<div class="chart"><div class="chart-head">${btn('ghost sm', `${icon('chevron-down')}Frequency`, '', ' aria-expanded="true" aria-controls="frequency"')}
		<ul class="legend" aria-label="Levels">${names.map((l) => `<li><button class="key" aria-pressed="${shown.includes(l)}">${swatch(l)}${named(l)} ${said(shown.includes(l) ? figure(total(l)) : 'hidden')}</button></li>`).join('')}</ul>${said(`${step} buckets`)}</div>
		<div id="frequency">${plot({ what: `Records over time, by ${step}`, ticks: [0, 1, 2, 3].slice(0, searched ? 3 : 4).map((i) => (i * top) / (searched ? 2 : 3)),
			stacks: Array.from({ length: places }, (_, i) => stack(shown.toReversed().map((l) => [l, counts[l][i] ?? 0]), top)),
			places: [0, 0.25, 0.5, 0.75, 1].map((x) => [at(whole * (1 - x)), x]),
			read: aDay && { at: read, name: `${at(whole - read * minutes)} to ${at(whole - (read + 1) * minutes)}`, rows: shown.filter((l) => counts[l][read]).map((l) => [l, figure(counts[l][read]), named(l)]) } })}</div></div>`;
	return pageHead(`What happened / the last ${aDay ? 'day' : 'hour'}`, 'Logs', 'What the installation’s services wrote, newest first.')
		+ (aDay ? spot({ eyebrow: ['err', `${total('fatal')} fatal`], verdict: `${mono('spin-proxy')} stopped at ${at(whole - read * minutes - 8)}, and is back.`,
			ex: `It ran out of memory, and was running again 4 s later. ${counts.error[read] + counts.error[read + 1]} of the day’s ${total('error')} errors are from the hour after it.`,
			figs: [['err', total('fatal') + total('error'), 'Errors'], ['warn', total('warn'), 'Warnings'], ['', records, 'Records']] })
			: spot({ eyebrow: ['err', `${total('error')} errors`], verdict: `${total('error')} errors in the last hour, each from ${mono(service)}.`,
				ex: 'No other service wrote an error.', figs: [['err', total('error'), 'Errors'], ['warn', total('warn'), 'Warnings'], ['', records, 'Records']] }))
		+ sectionHead('Search', all, 'Newest first')
		+ `<section class="panel"><div class="tools"><div>${pick('Runner', 'All runners', ...fleet.map((r) => r.name))}${pick('Workspace', 'All workspaces', ...machines.map((w) => w.name))}</div></div>
			<div class="tools query"><input class="mono" aria-label="Search" ${searched ? `value="${query}"` : `placeholder="Search, such as ${query}"`}>
			<div>${opens('Search syntax', 'syntax', { open: searched })}${aDay ? pick('Window', 'Last 24 hours', 'Last hour', 'Last 15 minutes') : pick('Window', 'Last hour', 'Last 15 minutes', 'Last 24 hours')}${btn('ghost sm', 'Live')}${btn('sm', 'Run')}</div></div>
			${help}${frequency}
			<table class="table log"><thead><tr>${['Time', 'Level', 'Source', 'Message'].map((h) => th(h)).join('')}</tr></thead><tbody>${found.map((r) => `<tr><td>${said(`${clock.slice(0, 10)} ${at(r.minutes, true)}`)}</td><td><span class="st ${level[r.level]}">${mark(level[r.level])}${r.level}</span></td><td>${mono(r.service)}${r.runner ? ` <span class="muted">on</span> <a href="#" class="link">${mono(r.runner)}</a>` : ''}</td><td class="wrap span"><span class="path">${r.message}</span></td></tr>`).join('')}</tbody></table>
			<div class="tools foot"><span class="muted">Showing 1–${found.length} of ${all}</span>${searched ? '' : `<div>${btn('ghost sm', 'Newer', '', ' disabled')}${btn('ghost sm', 'Older')}</div>`}</div></section>`;
}

// The audit log: who did what, newest first, every entry with its outcome, so that what the verdict says
// is checked row by row. Logins are left out until they are asked for, and one that failed is not.
function audit() {
	const failed = recorded.filter((e) => e.failed), people = new Set(recorded.filter((e) => !e.failed).map((e) => e.by));
	return pageHead('What happened / the last 24 hours', 'Audit log', 'Who did what. Entries are written by the operations themselves, and cannot be edited.')
		+ spot({ eyebrow: ['warn', `${failed.length} failed`], verdict: 'One login failed. Everything else was done.', ex: `Somebody tried ${strong(failed[0].by)} from ${mono(failed[0].from)}, an account this installation does not have.`,
			figs: [['', recorded.length, 'Entries'], ['warn', failed.length, 'Failed'], ['', people.size, 'People']] })
		+ sectionHead('Entries', recorded.length, 'Newest first')
		+ `<section class="panel"><div class="tools"><div>${filterOf('Window', 'Last 24 hours', 'Last 7 days', 'Last 30 days', 'All time')}${pick('Action', 'Any action')}${pick('Resource', 'Any resource')}</div>
			<div>${finds('Who', 'Anyone, by email')}</div><div class="only">${only('Hide logins', true)}${only('Show admins’ reads', false)}</div></div>
			<table class="table log"><thead><tr>${['When', 'Who', 'What', 'Outcome', 'On'].map((h) => th(h)).join('')}${th('Details', 'wide')}</tr></thead><tbody>${recorded.map((e) => `<tr><td class="span">${said(`${clock.slice(0, 10)} ${at(e.minutes, true)}`)}</td>
				<td class="span">${e.by} ${said(e.from)}</td><td class="lead">${e.action}</td><td class="lead"><span class="st ${e.failed ? 'err' : 'ok'}">${mark(e.failed ? 'err' : 'ok')}${e.failed ? 'Failed' : '<span class="muted">OK</span>'}</span></td>
				<td class="span">${e.kind ? `<span class="muted">${e.kind}</span> ${mono(e.name)}` : '<span class="muted">—</span>'}</td><td class="wrap wide"><span class="muted">${e.says}</span></td></tr>`).join('')}</tbody></table>
			<div class="tools foot"><span class="muted">Showing 1–${recorded.length} of ${recorded.length}</span></div></section>`;
}

// Costs: what the installation spends, a year of it by the month, under what this month is forecast to.
// A month's bar is its bill, of which two parts bought nothing: runners nobody held at the foot and
// bytes no workspace keeps over them. What this month is forecast to is an empty bar over what it has
// spent, and the budget a dashed line from the month it was set.
function costsPage(state) {
	const { spent, forecast, budget, months } = costs, now = months.at(-1), top = 1600;
	const money = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }), round = (n) => `$${Math.round(n).toLocaleString('en-US')}`;
	const parts = (m) => [['idle', m.idle], ['unstored', m.unstored], ['rest', m.total - m.idle - m.unstored]];
	const since = months.findIndex((m) => m.budget), read = months.length - 2;
	const key = (k, word) => `<li><span class="key">${swatch(k)}${word}</span></li>`;
	const chart = `<div class="chart"><div class="chart-head"><ul class="legend" aria-label="Series">${key('rest', 'Total')}${key('idle', 'Idle runners')}${key('unstored', 'Unstored')}${key('forecast', 'Forecast')}${key('budget', 'Budget')}</ul></div>
		${plot({ kind: 'tall', what: 'What each month cost, by month', ticks: [0, 400, 800, 1200, 1600].map(round), places: months.map((m, i) => [m.name, (i + 0.5) / months.length]),
			stacks: months.map((m) => (m === now ? `<span class="place">${stack(parts(m), top)}<i class="forecast" style="height:${(100 * forecast) / top}%"></i></span>` : `<span class="place">${stack(parts(m), top)}</span>`)),
			over: `<i class="budget" style="left:${(100 * since) / months.length}%;bottom:${(100 * budget) / top}%"></i>`, end: `<span style="--at:${budget / top}">${round(budget)}</span>`,
			read: state === 'read' && { at: read, name: `${months[read].name} ${clock.slice(0, 4)}`, rows: [['rest', money(months[read].total), 'total'], ['idle', money(months[read].idle), 'idle runners'], ['unstored', money(months[read].unstored), 'unstored'], ['budget', money(budget), 'budget']] } })}</div>`;
	const rows = months.toReversed().slice(0, 4).map((m) => `<tr><td><span class="rank-name">${m.name} ${clock.slice(0, 4)}</span>${m === now ? ' <span class="muted">so far</span>' : ''}</td><td class="num">${money(m.total)}</td><td class="num desk">${money(m.idle)}</td><td class="num desk">${money(m.unstored)}</td><td class="num desk">${m.budget ? money(m.budget) : '<span class="muted">None</span>'}</td></tr>`).join('');
	return pageHead('Installation / this month', 'Costs', 'What the cloud bills for this installation, as it was last read.', refresh())
		+ spot({ eyebrow: ['warn', 'Over its budget'], verdict: `This month is forecast to pass its budget by ${round(forecast - budget)}.`,
			ex: `${money(spent)} so far. Runners nobody held are ${money(now.idle)} of it, and bytes no workspace keeps ${money(now.unstored)}.`,
			figs: [['', round(spent), 'So far'], ['warn', round(forecast), 'Forecast'], ['', round(budget), 'Budget']] })
		+ sectionHead('The year', '', 'Newest first')
		+ '<p class="intro">Each month’s bill, beside an estimate of the runners nobody held and the bytes no workspace keeps.</p>'
		+ `<section class="panel">${chart}<table class="table short"><thead><tr>${th('Month')}${th('Total', 'num')}${th('Idle runners', 'num')}${th('Unstored', 'num')}${th('Budget', 'num')}</tr></thead><tbody>${rows}</tbody></table>
			<button class="fold">${icon('chevron-down')}${count(months.length - 4, 'earlier month')}</button></section>`;
}

// The person's teams in rows, each over the teams below it, and a team's own page. A row is its icon and
// its name over its path, who owns it, and what it holds of its own: a team below counts for itself.
const flat = (ts, level = 0) => ts.flatMap((t) => [[t, level], ...flat(t.teams, level + 1)]);
const thing = (kind, name, says, { tag, over } = {}) => `<div class="thing${over ? ' over' : ''}">${icon(glyphs[kind])}<span><a href="#" class="rank-name">${name}</a>${tag ? ` <span class="muted">${tag}</span>` : ''}</span>${says && `<span class="says">${says}</span>`}</div>`;
const figure = (n, one) => `<td class="num${n ? '' : ' none'}" data-of="${n === 1 ? one : `${one}s`}">${n}</td>`;
const teamRows = (ts) => `<table class="table kinds"><thead><tr>${th('Name')}${th('Owner')}${th('Projects', 'num')}${th('Workspaces', 'num')}${th('Members', 'num')}</tr></thead><tbody>${flat(ts).map(([t, level]) => `<tr style="--level:${level}">
	<td>${thing('team', t.path ? t.name : person.name, t.path && path(t.path), { tag: !t.path && t.name, over: t.teams.length })}</td><td class="muted">${t.owner === person.email ? 'You' : t.owner}</td>${figure(t.projects.length, 'project')}${figure(t.workspaces, 'workspace')}${figure(t.members, 'member')}</tr>`).join('')}</tbody></table>`;
function teamsPage() {
	const all = flat(teams).map(([t]) => t), owned = all.filter((t) => t.path && t.owner === person.email).length;
	return pageHead(count(all.length, 'team'), 'Teams', 'The teams you are in, each over the teams below it.', refresh() + btn('primary', `${icon('plus')}New team`, 'n'))
		+ spot({ eyebrow: ['idle', count(all.length, 'team')], verdict: `You are in ${count(all.length, 'team')}, and own ${owned} of them.`, ex: 'A team’s members share its network policies, model keys and secrets. What wants you in one is on its page.',
			figs: [['', all.length, 'Teams'], ['', owned, 'You own'], ['', all.reduce((n, t) => n + t.workspaces, 0), 'Workspaces']] })
		+ tabs([['Yours'], ['Every team']], 'Yours')
		+ sectionHead('Your teams', all.length) + `<section class="panel">${teamRows(teams)}</section>`;
}
function teamPage() {
	const [team] = teams, { projects, members, invited } = payments, until = day(-invited.inMinutes, true), below = flat(team.teams);
	const role = (m) => row2(m.name, `${m.email}${m.email === person.email ? ' · you' : ''}`, m.role, { verbs: m.email === person.email ? ' ' : verb('Edit') + more(m.name) });
	return `<a href="#" class="back">${icon('arrow-left')}Back to teams</a>`
		+ pageHead(`Team / ${team.path}`, team.name, 'Its members share its network policies, model keys and secrets.', '<a href="#" class="link">In the timeline</a>') + tabs([['Overview'], ['Settings']], 'Overview')
		+ spot({ eyebrow: ['warn', '2 things want you'], verdict: 'One invitation waits for a first login.', ex: `${invited.email} joins when they log in, until ${until}. ${count(team.members, 'member')} and ${count(team.workspaces, 'workspace')}.`,
			figs: [['', team.members, 'Members'], ['warn', 1, 'Invited'], ['', team.workspaces, 'Workspaces']] })
		+ sectionHead('Teams', below.length) + `<p class="intro">Each is given this team’s network policies, model keys and secrets. What it counts is its own.</p><section class="panel">${teamRows(team.teams)}</section>`
		+ sectionHead('Projects', projects.length, '', btn('sm', 'New project')) + '<p class="intro">Each a repository and the workspace that opens it, seen by this team’s members and by those of the teams below it.</p>'
		+ `<section class="panel"><table class="table kinds"><thead><tr>${th('Name')}${th('Repository')}${th('Workspaces')}${th('')}</tr></thead><tbody>${projects.map((p) => `<tr><td>${thing('project', p.name, p.says)}</td>
			<td>${mono(`<span class="muted">${p.repository}</span> ${p.ref}`)}</td><td class="muted">${p.yours} of yours · ${count(p.prebuilds, 'prebuild')} ready</td><td><div class="actions">${verb('New workspace')}</div></td></tr>`).join('')}</tbody></table></section>`
		+ sectionHead('Members', members.length, '', btn('sm', 'Add member')) + '<p class="intro">Each creates workspaces in the team and uses what it shares, and gets into a workspace only when its owner invites them.</p>'
		+ `<section class="panel">${row2('Everybody in the installation', 'Are not members by themselves: the team has who was added to it.', '', { verbs: verb('Add everybody') })}${members.map(role).join('')}${row2(invited.email, `Invited until ${until}`, invited.role, { k: 'warn', verbs: verb('Take back') })}</section>`;
}

// Each screen: its name, what the navigation marks and, under a place with pages, the page of it, the
// team and the project the screen is of, the teams folded in it, whether it is Administration's, the
// crumb, how it is drawn and its views, the first the one it opens on.
export const screens = {
	workspaces: { name: 'Workspaces', nav: 'Workspaces', crumb: ['Your work', 'Workspaces'], draw: workspaces,
		states: [['list', 'One list'], ['project', 'By project'], ['clear', 'All clear'], ['keys', 'Keys shown'], ['stop', 'Stop asked'], ['loading', 'Loading'], ['cold', 'Before the session'], ['error', 'Did not load']] },
	workspace: { name: 'Workspace', nav: 'Workspaces', of: ['Payments', 'payments'], crumb: [['team', 'Payments'], ['project', 'payments'], refunds.name], draw: workspace,
		states: [['running', 'Running'], ['menu', 'Menu open'], ['port', 'Port drafted'], ['access', 'Access edited'], ['stop', 'Stop asked'], ['suspended', 'Suspended'], ['stopped', 'Stopped'], ['reading', 'Being read'], ['desktop', 'Its desktop']] },
	teams: { name: 'Teams', nav: 'All teams', crumb: ['Teams'], draw: teamsPage },
	team: { name: 'Team', nav: 'Payments', folded: ['Refunds', 'Personal'], crumb: [['team', 'Payments']], draw: teamPage },
	'project-new': { name: 'New project', crumb: ['Teams', 'Projects'], draw: projectNew, states: [['open', 'Open'], ['failed', 'Failed']] },
	'registry-new': { name: 'New registry', nav: 'Installation', page: 'Upatches', admin: true, crumb: ['Administration', 'Installation', 'Upatches'], draw: registryNew },
	settings: { name: 'Settings', nav: 'Settings', crumb: ['Your account', 'Settings'], draw: settings, states: [['keys-listed', 'Keys'], ['revoke', 'Revoke asked']] },
	'admin-overview': { name: 'Admin overview', nav: 'Overview', admin: true, crumb: ['Administration', 'Overview'], draw: overview, states: [['problems', 'Problems'], ['evidence', 'Evidence open']] },
	'admin-runners': { name: 'Admin runners', nav: 'Runners', admin: true, crumb: ['Administration', 'Runners'], draw: runners, states: [['fleet', 'The fleet'], ['revoke', 'Revoke asked']] },
	'admin-network': { name: 'Admin network', nav: 'Network', admin: true, crumb: ['Administration', 'Network'], draw: network, states: [['open', 'Open'], ['saving', 'Saving'], ['failed', 'Failed'], ['conflict', 'Conflict'], ['waiting', 'Not applied yet']] },
	'admin-kernel': { name: 'Admin kernel protection', nav: 'Kernel protection', admin: true, crumb: ['Administration', 'Kernel protection'], draw: kernelPage, states: [['held', 'Two held'], ['release', 'Release asked'], ['quiet', 'A quiet day']] },
	'admin-jobs': { name: 'Admin jobs', nav: 'What happened', page: 'Jobs', admin: true, crumb: ['Administration', 'What happened', 'Jobs'], draw: jobs, states: [['list', 'The list'], ['run', 'Run asked']] },
	'admin-logs': { name: 'Admin logs', nav: 'What happened', page: 'Logs', admin: true, crumb: ['Administration', 'What happened', 'Logs'], draw: logs, states: [['newest', 'The newest'], ['day', 'A day, read'], ['syntax', 'Syntax open']] },
	'admin-costs': { name: 'Admin costs', nav: 'Installation', page: 'Costs', admin: true, crumb: ['Administration', 'Installation', 'Costs'], draw: costsPage, states: [['year', 'The year'], ['read', 'A month read']] },
	'admin-audit': { name: 'Admin audit', nav: 'What happened', page: 'Audit log', admin: true, crumb: ['Administration', 'What happened', 'Audit log'], draw: audit },
};

// What the surfaces do under a hand, once for a frame however often it is drawn. A verb with
// aria-expanded opens what it controls in place and puts the focus on its first field, on a
// confirmation's Cancel when there is none, or keeps it; pressed again, or Discard or Cancel in
// what it opened, or Escape in a confirmation, it closes it and the focus goes back to the verb. A
// verb that makes something (data-make) only opens its draft row, and Discard takes the row away.
// Nothing traps the focus: Tab leaves an open editor as it leaves a row. Opening an editor takes a
// draft, which closing it keeps once anything in it changed: the closed row then says Draft and its
// verb Resume. Discard drops it, and the row says what is saved again. A typed-name confirmation's
// verb waits for the exact name. While Alt is held each control's key is on its cap. A form sends
// nowhere here.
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
		if (b.matches('[role=switch]')) b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true');
		else if (b.matches('[aria-controls][aria-expanded]')) show(b, b.hasAttribute('data-make') || b.getAttribute('aria-expanded') !== 'true');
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
		if (t.matches('[data-reason]')) t.closest('.row-confirm').querySelector('[data-confirm]').disabled = !t.value.trim();
	});
	root.addEventListener('keydown', (event) => {
		if (event.key === 'Escape') event.target.closest('.row-confirm')?.querySelector('[data-close]')?.click();
	});
	root.addEventListener('submit', (event) => event.preventDefault());
	const keysShown = (shown) => root.querySelector('.shell')?.classList.toggle('keys', shown);
	addEventListener('keydown', (event) => { if (event.key === 'Alt') keysShown(true); });
	addEventListener('keyup', (event) => { if (event.key === 'Alt') keysShown(false); });
	addEventListener('blur', () => keysShown(false));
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
