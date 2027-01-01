// Shoots target.html into target/, writes the computed style of the patterns it draws to
// dist/patterns.json, and checks what the destination fixes. It exits 1 on any of these, after
// writing every image:
//   - a colour written in the page: every colour is a --spin-* token;
//   - a --spin-* token dist/tokens.css does not declare;
//   - text smaller than the body's other than the label rank (the mono, uppercase, at its size) or a key hint;
//   - two filled buttons in one view outside its open confirmations, or a fill whose label is under
//     4.5:1 (WCAG 2.2), or light's fill not being the cyan, #0A6FA3, or destructive;
//   - a view without one spot, or with two, but for the frame before the session is known; one of another
//     height at 1440 px than its skeleton's; or a strip in it of fewer than five;
//   - a card outside a Needs you section, or one without its next step;
//   - text cut off, or text, a control or a drawing run past its box or the page's edge;
//   - a machine's last hour drawn at another width than --spin-usage-width;
//   - text in neither of the palette's faces, a face that did not load or a weight fonts/ does not
//     ship, here or on the other pages this repository publishes;
//   - anything that moves but the title's cursor, which runs for less than 5 s and not at all when
//     reduced motion is asked for;
//   - a card that moves under the pointer;
//   - a viewer that does not draw the screen, the width and the theme a person clicks;
//   - a screen of the five-second or the recognition test that is not held to the above, or a
//     recognition screen that names the product in a word or shows its mark;
//   - a dialog on any screen but the console's sign-out, the one that says the session ended;
//   - a draft that does not say so in words: New · not created yet on a thing not made, Draft ·
//     not saved on an open editor, Draft and Resume on a closed one, and on a form page that a
//     reload discards it;
//   - an edit drawn otherwise than its phase: saving whose button does not say so and takes a
//     second press, failed without the server's words at each field it names, a summary of them
//     when there are several, and the focus on the first, conflict without the server's value
//     beside the draft and Review;
//   - a confirmation at none of the three levels, or not holding what its level asks: none said
//     in its row as its result, consequences with what it does and Cancel beside its verb, the one
//     fill in it, typed-name with its verb waiting for the exact name and the safer thing named; an
//     irreversible and wide verb (revoke a runner, delete a team, force-delete, delete all) at
//     another level; or a level drawn on no screen;
//   - a verb with aria-expanded that does not open what it controls with the focus on its first
//     field, or on Cancel in a confirmation with none, that moves as it opens a confirmation, whose Tab
//     is trapped in what it opened, or whose Discard or Cancel, or Escape in a confirmation, does not
//     close it and give the focus back to it, the row saying what is saved again;
//   - a pattern of dist/patterns.json that its screen does not draw.
//   - a key's cap drawn while Alt is not held, or, while it is, a control with a key and no cap.
// Each screen is drawn whole, at 1440 and 390 px wide, and in its other views at 1440, at 390 too
// where a view opens something under a hand; an image is as tall as its page. Each is held, and not
// drawn, at 1280 and 768 px, in a window wide enough for the root to grow, and at a larger text.
// `task target` runs it, in the image target/Dockerfile makes: playwright-core in /deps. With -check
// it reads the patterns alone, writes nothing, and exits 1 when dist/patterns.json is not what it
// read; `task check` runs that.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';

const { chromium } = createRequire('/deps/')('playwright-core');
const root = '/work';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png' };
const server = createServer(async (req, res) => {
	const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
	try {
		const body = await readFile(join(root, path));
		res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
		res.end(body);
	} catch {
		res.writeHead(404);
		res.end();
	}
});
await new Promise((r) => server.listen(4331, '127.0.0.1', r));
const at = (query) => `http://127.0.0.1:4331/target.html?${query}&bare`;

// What draws the console: the viewer, and the components and screens every page shares.
const [html, css, js] = await Promise.all(['target.html', 'lab.css', 'lab.js'].map((f) => readFile(join(root, f), 'utf8')));
const problems = [];
// Colour is written where styles are: the stylesheets and style attributes, comments aside. A pull
// request's number in the copy (#1532) is not a colour.
const styles = [html.match(/<style>([\s\S]*?)<\/style>/)[1], css, ...[...(html + js).matchAll(/style="([^"]*)"/g)].map((m) => m[1])].join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
const colours = styles.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/g) ?? [];
if (colours.length) problems.push(`colours that are not a token: ${colours.join(' ')}`);
// A token the palette does not make draws nothing, and nothing says so.
const tokens = await readFile(join(root, 'dist/tokens.css'), 'utf8');
const unknown = [...new Set([...(html + css + js).matchAll(/var\((--spin-[a-z0-9-]+)/g)].map((m) => m[1]))].filter((v) => !tokens.includes(`${v}:`));
if (unknown.length) problems.push(`tokens dist/tokens.css does not declare: ${unknown.join(' ')}`);

// WCAG 2.2's contrast of two computed colours, rgb() as getComputedStyle writes them.
const contrast = (a, b) => {
	const lum = (css) => {
		const [r, g, bl] = css.match(/[\d.]+/g).slice(0, 3).map((v) => {
			const c = Number(v) / 255;
			return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
		});
		return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
	};
	const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
};

// What a page draws its text in, run in the page: every element with text of its own asks for one
// of the palette's two faces (the first of --spin-font-sans and --spin-font-mono) at a weight
// dist/fonts.css declares, and the font set loads that face for it. A face that does not load is
// drawn in the fallback behind it, and a weight fonts/ does not ship in the nearest one it does,
// and nothing else fails: the page loads, in another face.
const faces = async (scope) => {
	const first = (v) => v.split(',')[0].trim().replace(/^['"]|['"]$/g, '');
	const root = getComputedStyle(document.documentElement);
	const palette = [first(root.getPropertyValue('--spin-font-sans')), first(root.getPropertyValue('--spin-font-mono'))];
	const used = new Map();
	for (const el of document.querySelectorAll(`${scope} *`)) {
		if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || !el.getClientRects().length) continue;
		const s = getComputedStyle(el);
		const key = `${s.fontWeight} ${first(s.fontFamily)}`;
		if (!used.has(key)) used.set(key, el.textContent.trim().slice(0, 24));
	}
	const out = [];
	for (const [key, text] of used) {
		const [weight, family] = [key.slice(0, key.indexOf(' ')), key.slice(key.indexOf(' ') + 1)];
		if (!palette.includes(family)) {
			out.push(`"${text}" is drawn in ${family}, not in ${palette.join(' or ')}`);
			continue;
		}
		const got = await document.fonts.load(`${weight} 16px "${family}"`, text);
		if (!got.length || got.some((f) => f.status !== 'loaded')) out.push(`${family} at ${weight} did not load, so "${text}" is drawn in a fallback`);
		else if (got[0].weight !== weight) out.push(`"${text}" asks for ${family} at ${weight}, which fonts/ does not ship: it is drawn at ${got[0].weight}`);
	}
	if (!document.querySelector(`${scope} .shell[aria-busy]`)) for (const face of palette) if (![...used.keys()].some((key) => key.endsWith(` ${face}`))) out.push(`nothing is drawn in ${face}`);
	return out;
};

// What every view holds, run in the page on the console's frame: its text sizes, its fills, its
// one spot, its cards and that nothing is cut off. The tokens are the frame's, which are the
// root's but in the recognition test's grey, which gives the frame faces of its own.
const read = (scope) => {
	const out = [];
	const frame = document.querySelector(scope);
	const root = getComputedStyle(frame);
	// Drawn, and not as it is written: a size in rem is what the root makes of it.
	const drawn = (size) => {
		const probe = frame.appendChild(document.createElement('i'));
		probe.style.cssText = `position:absolute;width:var(${size})`;
		const px = parseFloat(getComputedStyle(probe).width);
		probe.remove();
		return px;
	};
	const [label, body] = [drawn('--spin-rank-label-size'), drawn('--spin-rank-body-size')];
	const first = (v) => v.split(',')[0].trim().replace(/^['"]|['"]$/g, '');
	const mono = first(root.getPropertyValue('--spin-font-mono'));
	// A field's own text is drawn inside its control, and a range over it measures nothing.
	const own = (el) => !el.matches('textarea, select, option') && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
	const small = new Set();
	for (const el of frame.querySelectorAll('*')) {
		if (!own(el) || !el.getClientRects().length) continue;
		const s = getComputedStyle(el);
		const size = parseFloat(s.fontSize);
		const inMono = first(s.fontFamily) === mono && size === label;
		const allowed = (inMono && s.textTransform === 'uppercase') || (inMono && el.closest('kbd'));
		if (size < body && !allowed) small.add(`${el.className || el.tagName}:${size}px "${el.textContent.trim().slice(0, 24)}"`);
	}
	if (small.size) out.push(`smaller than the body's ${body} px: ${[...small].join(', ')}`);
	const fills = [...frame.querySelectorAll('.btn:is(.primary, .danger):not(:disabled)')].filter((b) => b.getClientRects().length);
	const outside = fills.filter((b) => !b.closest('.row-confirm'));
	if (outside.length > 1) out.push(`${outside.length} filled buttons: ${outside.map((b) => b.textContent.trim()).join(', ')}`);
	// A machine's last hour is drawn at the size its tokens give, which a rule for icons once took.
	const usage = drawn('--spin-usage-width');
	for (const s of frame.querySelectorAll('svg.spark')) {
		const w = s.getBoundingClientRect().width;
		if (s.getClientRects().length && Math.abs(w - usage) > 0.5) out.push(`a last hour is ${w} px wide, not --spin-usage-width's ${usage}`);
	}
	// The frame before the session is known has no page, and so no verdict. A page that is a screen the
	// person works in has none over it: what wants them is at the end of its places.
	const spots = frame.querySelectorAll('.spot').length, wants = frame.querySelector('.live') ? 0 : 1;
	if (spots !== wants && !frame.querySelector('.shell[aria-busy]')) out.push(`${spots} spots, where a page has ${wants ? 'one' : 'none over a screen'}`);
	// What a page counts is a strip only once there is enough of it to have a shape.
	const strip = frame.querySelectorAll('.signal i').length;
	if (strip && strip < 5) out.push(`a strip of ${strip}, where five is the fewest that has a shape`);
	// An action happens where its object is: the one dialog is the console's sign-out, which says
	// the session ended and cannot be dismissed.
	for (const d of frame.querySelectorAll('dialog, [role=dialog], [role=alertdialog], [aria-modal]')) {
		if (d.getAttribute('aria-label') !== 'Your session ended') out.push(`a dialog, "${(d.getAttribute('aria-label') || d.textContent).trim().slice(0, 32)}": an action happens where its object is`);
	}
	// A card is what needs the person: in the cards under a Needs you heading, with its next step - a
	// link that goes there or a button that answers - unless it is the shape of one still loading.
	for (const card of frame.querySelectorAll('.card')) {
		const heading = card.closest('.cards')?.previousElementSibling?.querySelector('h2')?.textContent.trim();
		const name = card.querySelector('h3')?.textContent.trim() ?? 'a card';
		if (heading !== 'Needs you') out.push(`"${name}" is a card under ${heading ? `"${heading}"` : 'no heading'}, where a card is what needs the person`);
		if (!card.closest('[aria-busy]') && !card.querySelector('.foot :is(a.go, button)')) out.push(`"${name}" has no next step`);
	}
	// Nothing is cut off: no text clipped by its box, and none drawn past the box it is in, or past
	// the page's edge.
	if (frame.scrollWidth > frame.clientWidth + 1) out.push(`the page is ${frame.scrollWidth - frame.clientWidth} px wider than its frame`);
	const boxes = '.card, .panel, .spot, .fig, .side, .bar, .head, .sec-head, td, th, .btn, .chip, kbd, .row2, .fact, .seg, .field, .readout, .editor, .row-confirm, .disclosure, .menu-list';
	for (const el of frame.querySelectorAll('*')) {
		if (!own(el) || !el.getClientRects().length) continue;
		const s = getComputedStyle(el);
		const text = el.textContent.trim().slice(0, 48);
		if (s.overflowX !== 'visible' && el.scrollWidth > el.clientWidth + 1) out.push(`cut: "${text}", ${el.scrollWidth - el.clientWidth} px short`);
		const box = el.parentElement.closest(boxes);
		if (!box) continue;
		const b = box.getBoundingClientRect();
		for (const n of el.childNodes) {
			if (n.nodeType !== 3 || !n.textContent.trim()) continue;
			const range = document.createRange();
			range.selectNodeContents(n);
			const r = range.getBoundingClientRect();
			if (r.right > b.right + 1 || r.left < b.left - 1) out.push(`past its box: "${text}" runs ${Math.round(Math.max(r.right - b.right, b.left - r.left))} px out of its ${box.className || box.tagName}`);
		}
	}
	// A control or a drawing has no text of its own to be cut: it is cut when its box clips it, which
	// a panel's rounded corner does to whatever runs past its edge.
	for (const el of frame.querySelectorAll('.btn, .verb, .chip, kbd, .menu-list, .spark, .signal, input, select, textarea')) {
		if (!el.getClientRects().length) continue;
		const box = el.parentElement.closest('.card, .panel, .spot, .side, .bar') ?? frame;
		const [r, b] = [el.getBoundingClientRect(), box.getBoundingClientRect()];
		const name = el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24) || el.className.baseVal || el.className;
		if (r.right > b.right + 1 || r.left < b.left - 1) out.push(`past its box: "${name}" runs ${Math.round(Math.max(r.right - b.right, b.left - r.left))} px out of its ${box.className || box.tagName}`);
	}
	// A key is in its control's aria-keyshortcuts, and on its cap only while Alt is held.
	const held = !!frame.querySelector('.shell.keys');
	for (const el of frame.querySelectorAll('[aria-keyshortcuts]')) {
		if (el.getClientRects().length && held !== !!el.querySelector('kbd')?.getClientRects().length) out.push(`"${el.textContent.trim()}" ${held ? 'has a key and no cap while Alt is held' : 'has its key on a cap, and Alt is not held'}`);
	}
	return { out, fills: fills.map((b) => ({ word: b.firstChild.textContent.trim(), danger: b.matches('.danger'), bg: getComputedStyle(b).backgroundColor, fg: getComputedStyle(b).color })) };
};

// What the surfaces hold in a view, run in the page: a draft says so in words, each edit is drawn
// as its phase says, and each confirmation holds what its level asks.
const surfaces = (scope) => {
	const out = [];
	const frame = document.querySelector(scope);
	const seen = (el) => !!el && el.getClientRects().length > 0;
	// What a person reads of it, as written: the words it draws, and not those its styles hide.
	const text = (el) => {
		let s = '';
		const walk = el && document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
		for (let n = walk?.nextNode(); n; n = walk.nextNode()) if (n.parentElement.getClientRects().length) s += n.textContent;
		return s.replace(/\s+/g, ' ').trim();
	};
	const made = /^New · not [a-z]+ yet$/;
	// A refusal: each field it names is invalid and described by the server's words, several are
	// listed over them in their order, each a link to its field, and the focus is on the first.
	const refused = (scope, name) => {
		const bad = [...scope.querySelectorAll('[aria-invalid=true]')];
		if (!bad.length) return [`${name} failed, and no field says where`];
		const o = [];
		for (const f of bad) {
			const words = (f.getAttribute('aria-describedby') ?? '').split(' ').map((id) => document.getElementById(id)).find((el) => el?.matches('.error'));
			if (!seen(words) || !text(words)) o.push(`${name}: a field it refused has none of the server's words at it`);
		}
		const links = [...scope.querySelectorAll('.error-summary a')].map((a) => a.getAttribute('href').slice(1));
		if (bad.length > 1 && links.join() !== bad.map((f) => f.id).join()) o.push(`${name}: ${bad.length} fields refused, and the summary over them lists ${links.length ? links.join(', ') : 'none'}`);
		if (document.activeElement !== bad[0]) o.push(`${name}: the focus is on ${document.activeElement.id || document.activeElement.tagName}, not the first field refused`);
		return o;
	};
	for (const row of frame.querySelectorAll('.row-editor')) {
		if (!seen(row)) continue;
		const name = `"${text(row.querySelector(':scope > .row2 .k b'))}"`;
		const editor = row.querySelector(':scope > .editor');
		const says = row.querySelector(':scope > .row2 .draft-says');
		const said = seen(says) ? text(says) : '';
		const verb = text(row.querySelector(':scope > .row2 [aria-controls]'));
		if (row.classList.contains('draft-row')) {
			if (!made.test(said)) out.push(`the draft row ${name} says "${said}", not that it is new and not made yet`);
		} else if (seen(editor)) {
			if (said !== 'Draft · not saved' || verb !== 'Close') out.push(`${name} is open, and says "${said}" with ${verb}, not Draft · not saved with Close`);
		} else if (row.hasAttribute('data-draft')) {
			if (said !== 'Draft' || verb !== 'Resume') out.push(`${name} holds a draft, closed, and says "${said}" with ${verb}, not Draft with Resume`);
		} else if (said || verb !== 'Edit') out.push(`${name} holds no draft, and says "${said}" with ${verb}, not nothing with Edit`);
		if (!seen(editor)) continue;
		const send = editor.querySelector('.edit-foot .acts .btn:last-child');
		const phase = row.dataset.phase;
		if (phase === 'saving' && !(send.getAttribute('aria-disabled') === 'true' && /…$/.test(text(send)))) out.push(`${name} is saving, and its button says "${text(send)}" and takes a second press`);
		if (phase === 'conflict' && (text(send) !== 'Review' || !seen(editor.querySelector('.theirs')))) out.push(`${name} is in conflict without the server's value beside its draft, and Review`);
		if (phase === 'failed') out.push(...refused(editor, name));
	}
	for (const form of frame.querySelectorAll('.form-page')) {
		const name = `"${text(form.querySelector('h1')).replace(/_$/, '')}"`;
		if (!made.test(text(form.querySelector('.head .draft-says')))) out.push(`${name} does not say that it is new and not made yet`);
		if (!/reload/.test(text(form.querySelector('.form-foot')))) out.push(`${name} does not say that a reload discards its draft`);
		if (form.querySelector('[aria-invalid=true]') || form.querySelector('.error-summary')) out.push(...refused(form, name));
	}
	for (const c of frame.querySelectorAll('.row-confirm')) {
		if (!seen(c)) continue;
		const level = c.dataset.level;
		const verb = c.querySelector('[data-confirm]');
		const ask = `"${text(c.querySelector('h3') ?? c).slice(0, 40)}"`;
		if (level === 'none') {
			if (c.getAttribute('role') !== 'status' || verb || c.querySelector('input')) out.push(`${ask} ran at once, and is not said in its row as its result`);
			continue;
		}
		if (!['consequences', 'typed-name'].includes(level)) {
			out.push(`${ask} is a confirmation at no level: "${level}"`);
			continue;
		}
		if (!text(c.querySelector('h3 + p')) || !seen(c.querySelector('[data-close]')) || !verb) out.push(`${ask} does not say what it does, or has no Cancel beside its verb`);
		const filled = [...c.querySelectorAll('.btn:is(.primary, .danger)')];
		if (filled.length !== 1 || filled[0] !== verb) out.push(`${ask} is filled at ${filled.map(text).join(', ') || 'nothing'}, not at its verb alone`);
		if (level === 'typed-name') {
			const input = c.querySelector('input[data-name]');
			if (!input || !verb?.disabled) out.push(`${ask} asks for no name, or its verb does not wait for it`);
			if (!text(c.querySelector('.instead'))) out.push(`${ask} does not name the safer thing`);
		} else if (/^(Delete team|Force delete|Delete all)/.test(text(verb)) || (text(verb) === 'Revoke' && c.closest('.table'))) out.push(`${ask} is irreversible and wide, and does not wait for the name`);
	}
	return out;
};

// What moves on the page, run in the page: each animation's name, how long it runs, and how often.
const motion = () => document.getAnimations().map((a) => {
	const t = a.effect.getComputedTiming();
	return { name: a.animationName ?? a.constructor.name, duration: t.duration, iterations: t.iterations };
});

// The patterns the dashboard's components are held to, by the screen each is read on, as it opens or
// in the view its state= names: a pattern is the first element its selector finds in the frame, so what
// is around it is what the console puts there - a verdict is on the spot, in the spot's text. Where a
// pattern has a state it is the one that is fine (ok) unless its name ends in another, and a figure is
// an amount, which has none. What else its name says is done to it first, or to the control it is in:
// -sm and -lg, a button's other sizes; -hover, -focus-visible and -disabled at its end; and
// before that :pressed, :checked, :indeterminate, :invalid and :read-only. forms is one selector in
// each of the forms named. A selector may end in what is drawn in its element, ::after.
const forms = (name, selector, ...states) => Object.fromEntries(['', ...states].map((state) => [name + state, selector]));
const button = (kind, selector) => forms(`button-${kind}`, selector, '-sm', '-lg', '-hover', '-focus-visible', '-disabled');
const marks = (at, states) => Object.fromEntries(Object.entries(states).map(([tone, k]) => [`mark-${tone}${at && '-on-spot'}`, `${at || ':not(.spot *)'}.mark.${k}`]));
const patterns = {
	workspaces: {
		card: '.card', panel: '.panel', 'spot-warning': '.spot', 'spot-say': '.spot .say',
		...button('primary', '.btn.primary'), ...button('ghost', '.btn.ghost:not(.icon, .sm)'), ...forms('button-ghost:pressed', '.btn.ghost:not(.icon, .sm)', '-hover'),
		...forms('verb', '.verb:not(.danger)', '-hover', '-focus-visible', '-disabled'), avatar: '.avatar',
		'rank-title': '.rank-title', 'rank-verdict': '.spot .rank-verdict', 'rank-section': '.sec-head .rank-section', 'rank-name': '.review .rank-name', 'rank-name-mono': '.rank-name.mono', 'rank-label': '.head .rank-label', 'section-count': '.sec-head .count',
		'spot-eyebrow': '.spot .eyebrow', 'spot-label': '.fig .rank-label', 'rank-figure-good': '.fig.ok .rank-figure', 'rank-figure-failed': '.fig.err .rank-figure',
		...forms('nav-item', '.nav a:not([aria-current], .page)', '-hover', '-focus-visible'), ...forms('nav-item-current', '.nav a[aria-current]', '-focus-visible'),
		filter: '.seg', ...forms('filter-option', '.seg button:not([aria-pressed=true])', '-hover', '-focus-visible'), ...forms('filter-current', '.seg button[aria-pressed=true]', '-focus-visible'),
		chip: '.chip.ok', 'table-head': '.table th:nth-child(2)', 'table-head-first': '.table th:first-child', 'table-head-last': '.table th:last-child', 'card-hover': '.card',
		...marks('.spot ', { good: 'ok', waiting: 'warn', rest: 'idle:not(.held)', failed: 'err' }),
	},
	'workspaces&state=project': { 'chip-waiting': '.chip.warn', 'chip-rest': '.chip.idle:not(.held)', 'chip-suspended': '.chip.held', 'chip-failed': '.chip.err',
		...marks('', { good: 'ok', waiting: 'warn', rest: 'idle:not(.held)', suspended: 'held', failed: 'err' }) },
	'workspaces&state=clear': { spot: '.spot', 'spot-eyebrow-good': '.spot .eyebrow' },
	'workspaces&state=error': { 'spot-error': '.spot', 'spot-eyebrow-failed': '.spot .eyebrow' },
	'workspaces&state=loading': { skeleton: '.panel .skel::before', 'skeleton-on-spot': '.spot .skel.rank-body::before' },
	'workspaces&state=keys': { 'card-selected': '.card[aria-current]', kbd: '.btn:not(.primary) kbd' },
	'workspaces&state=stop': { 'confirm-danger': '.row-confirm.takes', 'confirm-ask': '.row-confirm h3', 'confirm-cancel': '.row-confirm [data-close]' },
	workspace: { ...button('secondary', '.head .btn:not(.primary, .ghost)'), ...forms('tab', '.tabs a:not([aria-current])', '-hover', '-focus-visible'), ...forms('tab-current', '.tabs a[aria-current]', '-focus-visible'),
		'meter-track': '.meter.ok', 'meter-fill': '.meter.ok i', 'rank-figure': '.fig:not(.ok, .warn, .err, .idle) .rank-figure', 'panel-ask': '.panel.ask', ...forms('help', '.help', '-hover', '-focus-visible'), 'help-icon': '.help > svg', ...forms('input-lines', 'textarea:not(.mono)', '-focus-visible', '-disabled') },
	'workspace&state=running': { 'nav-branch-of': '.tree a[aria-current=location]', 'crumb-icon': '.crumb .kind > svg' },
	teams: { 'thing-icon': '.thing > svg', 'thing-says': '.thing > .says', 'thing-guide': '.thing.over::after' },
	team: { ...forms('nav-branch', '.tree .node > a:not([aria-current])', '-hover', '-focus-visible'), ...forms('nav-branch-current', '.tree a[aria-current=page]', '-focus-visible'),
		...forms('nav-fold', '.tree .fold', '-hover', '-focus-visible'), 'nav-guide': '.tree .in::before' },
	'workspace&state=stop': { 'spot-asked': '.spot', 'spot-asked-verdict': '.spot .rank-verdict', 'spot-asked-eyebrow': '.spot .eyebrow' },
	'workspace&state=desktop': forms('button-waiting', '.btn.waits', '-hover', '-focus-visible'),
	'workspace&state=suspended': marks('.spot ', { suspended: 'held' }),
	'workspace&state=menu': { menu: '.menu-list', ...forms('menu-item', '.menu-list button', '-hover', '-focus-visible'), 'menu-icon': '.menu-list button > svg', 'menu-icon-danger': '.menu-list .danger > svg' },
	'project-new': { draft: '.draft-says', 'panel-form': '.form-page section > .panel', ...forms('input', '.field input:not(.mono)', '-focus-visible', ':invalid', ':invalid-focus-visible', ':read-only'),
		...forms('input-mono', '.field input.mono', '-focus-visible', ':invalid'), ...forms('unfold', '.unfold > summary', '-focus-visible'), 'unfold-chevron': '.unfold > summary > svg',
		...forms('input-select', '.field select', '-focus-visible', '-disabled'), 'select-chevron': '.field .picks > svg' },
	settings: { ...forms('verb-danger', '.verb.danger', '-hover', '-focus-visible'), ...forms('switch', '.switch[aria-checked=false]', '-focus-visible', '-disabled', ':checked', ':checked-focus-visible', ':checked-disabled'),
		...forms('switch-knob', '.switch[aria-checked=false] i', '-disabled', ':checked', ':checked-disabled') },
	'workspace&state=access': { ...forms('radio', '.choice input:not(:checked)', '-focus-visible', '-disabled', ':checked', ':checked-focus-visible', ':checked-disabled'),
		...forms('radio-mark', '.choice input:not(:checked)::after', ':checked', ':checked-disabled') },
	'registry-new': { ...forms('input-file', 'input[type=file]', '-focus-visible', '-disabled'), ...forms('file-button', 'input[type=file]::file-selector-button', '-disabled') },
	'admin-audit': { ...forms('input-search', '.finds input', '-focus-visible', '-disabled'), 'search-glass': '.finds > svg',
		...forms('checkbox', '.tools label input:not(:checked)', '-focus-visible', '-disabled', ...[':checked', ':indeterminate'].flatMap((is) => [is, `${is}-focus-visible`, `${is}-disabled`])),
		...forms('checkbox-mark', '.tools label input:not(:checked)::after', ...[':checked', ':indeterminate'].flatMap((is) => [is, `${is}-disabled`])) },
	'admin-logs': { ...marks('', { fact: 'small' }), 'spot-failed': '.spot', 'rank-figure-waiting': '.fig.warn .rank-figure' },
	'admin-logs&state=day': { ...Object.fromEntries(['fatal', 'error', 'warn', 'info', 'debug', 'none'].map((l) => [`chart-level-${l}`, `.part.${l}`])),
		...forms('chart-plot', '.area', '-focus-visible'), 'chart-rule': '.rule', 'chart-band': '.band', 'chart-readout': '.readout', ...forms('chart-key', '.key', '-hover'), 'chart-swatch': '.swatch', 'rank-axis': '.plot .y' },
	'admin-logs&state=syntax': { 'chart-key-hidden': '.key[aria-pressed=false]' },
	'admin-costs': { 'chart-plot-tall': '.area', 'chart-part': '.part.rest', 'chart-part-quiet': '.part.unstored', 'chart-part-strong': '.part.idle', 'chart-forecast': '.area .forecast', 'chart-budget': '.area .budget' },
	'admin-network': forms('input-lines-mono', 'textarea.mono', '-focus-visible'),
	'admin-network&state=saving': { 'input-disabled': '.port input[readonly]' },
	// No element is of class rank-body: the frame sets it, and text with no rank of its own is in it.
	'admin-overview&state=evidence': { 'rank-body': '.fact > span:nth-child(2)', 'rank-body-mono': '.fact .mono', 'meter-fill-warning': '.meter.warn i' },
	'admin-runners&state=revoke': button('danger', '.btn.danger'),
	'admin-jobs': marks('', { moving: 'going' }),
	'admin-jobs&state=run': { confirm: '.row-confirm:not(.takes)', 'confirm-verb': '.row-confirm [data-confirm]' },
};
// How far apart a page sets its parts, by the part under and the one over it; and in a panel of rows,
// the rule over a row, and how far a row's first word is from the panel's edge.
const gaps = {
	'gap-after-back': ['project-new', '.back + *'], 'gap-tabs': ['workspace', '.tabs'], 'gap-after-tabs': ['workspace', '.tabs + *'],
	'gap-section': ['workspaces', '.spot + .sec-head'], 'gap-panel': ['workspaces', '.sec-head + .panel'], 'gap-spot': ['admin-overview', '.head + .spot'],
};
// What each is read at, which is what the dashboard reads its own at: a change here is one there. A
// size is read only where the pattern fixes it and not what it holds. transform is what translate,
// rotate, scale and transform make together, as a matrix to three decimals.
const sides = ['top', 'right', 'bottom', 'left'];
const properties = ['color', 'opacity', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat', 'background-origin',
	...sides.flatMap((side) => [`border-${side}-color`, `border-${side}-width`, `padding-${side}`]), 'border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius',
	'box-shadow', 'outline-style', 'outline-width', 'outline-color', 'outline-offset', 'clip-path', 'transform', 'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'text-transform', 'row-gap', 'column-gap', 'width', 'height'];
const sized = {
	width: /^(avatar|mark|nav-(fold|guide)|(thing|crumb)-icon|thing-guide|(checkbox|radio|switch)(?!-mark-)|(select|unfold)-chevron|search-glass|menu-icon|help|meter-track|chart-swatch)/,
	height: /^(button|confirm-(verb|cancel)|avatar|chip|mark|kbd|draft|meter-track|spot(-warning|-error|-failed|-asked)?$|skeleton|nav-(item|branch|fold)|(thing|crumb)-icon|tab(-|$)(?!le)|filter-|verb|menu-i|help|input(?!-lines)|file-button|checkbox|radio|switch|(select|unfold)-chevron|search-glass|chart-(plot|rule|budget|swatch|key))/,
};
// Puts a pattern's element, or the control it is in, in the states its name says, and marks it for the
// pointer and the focus; and reads it, then leaves it as it was.
const put = ([selector, states]) => {
	const el = [...document.querySelectorAll(`#frame ${selector}`)].find((e) => e.getClientRects().length);
	if (!el) return false;
	const control = el.closest('button, a, input, select, textarea, summary') ?? el;
	const size = (to) => ({ className: `${control.className} ${to}` });
	const says = { sm: size('sm'), lg: size('lg'), pressed: { ariaPressed: 'true' }, checked: control.matches('[role=switch]') ? { ariaChecked: 'true' } : { checked: true }, indeterminate: { indeterminate: true }, invalid: { ariaInvalid: 'true' }, 'read-only': { readOnly: true }, disabled: { disabled: true } };
	const now = Object.assign({}, ...states.map((s) => says[s]));
	window.held = { el, control, was: Object.fromEntries(Object.keys(now).map((k) => [k, control[k]])) };
	Object.assign(control, now);
	control.setAttribute('data-held', '');
	return true;
};
const computed = ([part, properties]) => {
	const { el, control, was } = window.held;
	const style = getComputedStyle(el, part);
	const out = Object.fromEntries(properties.map((p) => [p, style.getPropertyValue(p)]));
	const { translate, rotate, scale, transform } = style;
	const moved = [translate !== 'none' && `translate(${translate.replace(' ', ',')})`, rotate !== 'none' && `rotate(${rotate})`, scale !== 'none' && `scale(${scale.replace(' ', ',')})`, transform !== 'none' && transform];
	const { a, b, c, d, e, f } = new DOMMatrix(moved.filter(Boolean).join(' ') || 'none');
	out.transform = [a, b, c, d, e, f].map((n) => Math.round(n * 1000) / 1000).join(' ');
	// What has no words says nothing of the text around it: a mark is one mark in a label and in a row.
	const words = part ? style.content !== '""' : el.matches('input:not([type=checkbox], [type=radio]), select, textarea') || el.textContent.trim();
	if (!words) {
		const unseen = (p) => /^(font|line-height|letter-spacing|text-transform)/.test(p) || (p === 'color' && !el.matches('svg, :has(svg)'))
			|| (p === 'outline-color' && out['outline-style'] === 'none') || (/^border.*color$/.test(p) && out[p.replace('color', 'width')] === '0px');
		for (const p of Object.keys(out).filter(unseen)) delete out[p];
	}
	control.removeAttribute('data-held');
	Object.assign(control, was);
	return out;
};
// JSON with every object's keys in order, so that a change is a line of its diff.
const ordered = (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v);

const browser = await chromium.launch();
// Drawn at 2x, the density the operator's screen and most of the team's are: a 1x image shown on
// one is enlarged and its type reads soft, which is the image's fault and not the face's.
const scale = 2;
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: scale });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
const open = async (query) => {
	await page.goto(at(query));
	await page.waitForSelector('body[data-ready="1"]');
};
const fillLine = (name, theme, fills) => fills.map((fill) => {
	const ratio = contrast(fill.bg, fill.fg);
	if (ratio < 4.5) problems.push(`${name}: the fill's label, ${fill.word}, is ${ratio.toFixed(2)}:1`);
	if (theme === 'light' && fill.bg !== (fill.danger ? 'rgb(192, 48, 63)' : 'rgb(10, 111, 163)')) problems.push(`${name}: ${fill.word}'s fill is ${fill.bg}, not ${fill.danger ? 'destructive' : 'the cyan'}`);
	return `, ${fill.word} filled, its label ${ratio.toFixed(2)}:1`;
}).join('');

const finish = async () => {
	await browser.close();
	server.close();
	console.log(problems.length ? `\n${problems.join('\n')}` : '\nno problems');
	process.exit(problems.length ? 1 : 0);
};

// The patterns, before anything else here moves the pointer or the focus. A typed-name confirmation is
// given its name first: its verb is the console's destructive button, and it is its outline until then.
await page.emulateMedia({ reducedMotion: 'reduce' });
const looks = {};
const devtools = await page.context().newCDPSession(page);
for (const domain of ['DOM', 'CSS']) await devtools.send(`${domain}.enable`);
// The pointer or the keyboard's focus on the element put marked, without moving either.
const force = async (states) => {
	const { root: { nodeId: top } } = await devtools.send('DOM.getDocument');
	const { nodeId } = await devtools.send('DOM.querySelector', { nodeId: top, selector: '[data-held]' });
	await devtools.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: states });
	return () => devtools.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
};
for (const [screen, selectors] of Object.entries(patterns)) for (const theme of ['light', 'dark']) {
	await open(`screen=${screen}&theme=${theme}`);
	for (const field of await page.$$('#frame input[data-name]:visible')) await field.fill(await field.getAttribute('data-name'));
	for (const [name, selector] of Object.entries(selectors)) {
		const [host, part] = selector.split('::');
		const states = [...name.matchAll(/:(pressed|checked|indeterminate|invalid|read-only)|-(disabled|sm|lg)$/g)].map((m) => m[1] ?? m[2]);
		if (!await page.evaluate(put, [host, states])) {
			problems.push(`${screen}, ${theme}: draws no ${name}, ${selector}`);
			continue;
		}
		const pointed = name.match(/-(hover|focus-visible)$/)?.[1];
		const release = pointed && await force([pointed]);
		(looks[name] ??= {})[theme] = await page.evaluate(computed, [part && `::${part}`, properties.filter((p) => sized[p]?.test(name) ?? true)]);
		await release?.();
	}
}
const between = (selector) => {
	const el = document.querySelector(`#frame ${selector}`);
	return el ? `${Math.round((el.getBoundingClientRect().top - el.previousElementSibling.getBoundingClientRect().bottom) * 100) / 100}` : null;
};
for (const [name, [screen, selector]] of Object.entries(gaps)) for (const theme of ['light', 'dark']) {
	await open(`screen=${screen}&theme=${theme}`);
	const px = await page.evaluate(between, selector);
	if (px === null) problems.push(`${screen}, ${theme}: draws no ${name}, ${selector}`);
	else (looks[name] ??= {})[theme] = { 'in px': px };
}
for (const theme of ['light', 'dark']) {
	await open(`screen=workspace&theme=${theme}`);
	const { edge, rule } = await page.evaluate(() => {
		const row = document.querySelector('#frame .panel > .row2 + .row2'), style = getComputedStyle(row);
		const word = document.createRange();
		word.selectNodeContents(row.querySelector('.rank-name'));
		return { edge: word.getBoundingClientRect().left - row.parentElement.getBoundingClientRect().left, rule: `${style.borderTopWidth} ${style.borderTopColor}` };
	});
	(looks['panel-edge'] ??= {})[theme] = { 'in px': `${edge}` };
	(looks['panel-rule'] ??= {})[theme] = { border: rule };
}
const file = join(root, 'dist/patterns.json');
// Written once: a property's commonest light value is its default, a look's light says where it differs
// from that, and its dark where it differs from its light. null is a property the look is not read at.
const commonest = (values) => {
	const count = new Map();
	for (const v of values) count.set(v, (count.get(v) ?? 0) + 1);
	return [...count].reduce((a, b) => (b[1] > a[1] ? b : a))[0];
};
// A look a theme did not draw is a problem said above, and is not written.
const both = Object.fromEntries(Object.entries(looks).filter(([, { light, dark }]) => light && dark));
const named = [...new Set(Object.values(both).flatMap(({ light }) => Object.keys(light)))];
const defaults = Object.fromEntries(named.map((p) => [p, commonest(Object.values(both).map(({ light }) => light[p]))]).filter(([, v]) => v !== undefined));
const apart = (style, from) => Object.fromEntries([...new Set([...Object.keys(style), ...Object.keys(from)])].filter((p) => style[p] !== from[p]).map((p) => [p, style[p] ?? null]));
const once = Object.fromEntries(Object.entries(both).map(([name, { light, dark }]) => [name, { light: apart(light, defaults), dark: apart(dark, light) }]));
const over = (from, style) => Object.fromEntries(Object.entries({ ...from, ...style }).filter(([, v]) => v !== null));
const whole = Object.fromEntries(Object.entries(once).map(([name, { light, dark }]) => [name, { light: over(defaults, light), dark: over(over(defaults, light), dark) }]));
if (JSON.stringify(whole, ordered) !== JSON.stringify(both, ordered)) problems.push('dist/patterns.json: what is written once does not read back as what was drawn');
const json = `${JSON.stringify({ version: 2, chromium: browser.version(), properties, defaults, patterns: once }, ordered, 2)}\n`;
if (process.argv.includes('-check')) {
	if (json !== await readFile(file, 'utf8').catch(() => '')) problems.push('dist/patterns.json is not what target.html, lab.css, lab.js, world.js and dist/tokens.css draw now: run `task target`');
	await finish();
}
await writeFile(file, json);
console.log(`dist/patterns.json: ${Object.keys(once).length} patterns`);

// Each screen at each width, and its other views, drawn at its end state, as reduced motion asks for it.
// A screen's first view is the one it opens on.
const screens = ['workspaces', 'workspace', 'teams', 'team', 'project-new', 'registry-new', 'settings', 'admin-overview', 'admin-runners', 'admin-network', 'admin-kernel', 'admin-jobs', 'admin-logs', 'admin-audit', 'admin-costs'];
const views = [
	...screens.flatMap((s) => [[s, '', 'desktop'], [s, '', 'phone']]),
	...['clear', 'loading', 'cold', 'error', 'project', 'keys'].map((v) => ['workspaces', v, 'desktop']), ['workspaces', 'loading', 'phone'], ['workspaces', 'cold', 'phone'], ['workspace', 'reading', 'desktop'], ['workspace', 'desktop', 'desktop'], ['workspace', 'desktop', 'phone'], ['workspace', 'menu', 'desktop'], ['workspace', 'access', 'desktop'], ['admin-overview', 'evidence', 'desktop'], ['admin-network', 'waiting', 'desktop'], ['admin-logs', 'syntax', 'desktop'], ['admin-logs', 'day', 'desktop'], ['admin-logs', 'day', 'phone'], ['admin-costs', 'read', 'desktop'],
	...[['workspaces', 'stop'], ['settings', 'revoke'], ['workspace', 'port'], ['workspace', 'stop'], ['workspace', 'suspended'], ['workspace', 'stopped'], ['admin-network', 'saving'], ['admin-network', 'failed'], ['admin-network', 'conflict'], ['project-new', 'failed'], ['admin-runners', 'revoke'], ['admin-kernel', 'release'], ['admin-kernel', 'review'], ['admin-kernel', 'menu'], ['admin-kernel', 'quiet'], ['admin-jobs', 'run']].flatMap(([s, v]) => [[s, v, 'desktop'], [s, v, 'phone']]),
];
// A verdict takes the place its skeleton held, whatever it says.
await open('screen=workspaces&theme=light&state=loading');
const spotHeight = await page.evaluate(() => document.querySelector('#frame .spot').getBoundingClientRect().height);
for (const [screen, state, width] of views) {
	const px = width === 'phone' ? 390 : 1440;
	await page.setViewportSize({ width: px, height: 900 });
	for (const theme of ['light', 'dark']) {
		const name = [screen, state, width === 'phone' ? 'phone' : '', theme].filter(Boolean).join('.');
		await open(`screen=${screen}&width=${width}&theme=${theme}${state ? `&state=${state}` : ''}`);
		const { out, fills } = await page.evaluate(read, '#frame');
		if (width === 'desktop') {
			const tall = await page.evaluate(() => document.querySelector('#frame .spot')?.getBoundingClientRect().height ?? 0);
			if (tall && tall !== spotHeight) out.push(`its spot is ${tall} px tall, and ${spotHeight} while it is read: its answer would move the page`);
		}
		out.push(...(await page.evaluate(surfaces, '#frame')));
		out.push(...(await page.evaluate(faces, '#frame')));
		const still = await page.evaluate(motion);
		if (still.length) out.push(`moves under reduced motion: ${still.map((m) => m.name).join(', ')}`);
		problems.push(...out.map((f) => `${name}: ${f}`));
		const png = await page.screenshot({ path: join(root, 'target', `${name}.png`), fullPage: true });
		const [w, h] = [png.readUInt32BE(16), png.readUInt32BE(20)];
		if (w !== px * scale) problems.push(`${name}.png is ${w} px wide, not ${px * scale}`);
		console.log(`target/${name}.png ${w}x${h}${fillLine(name, theme, fills)}`);
	}
}
// Between the two widths an image is drawn at, a frame is held to the same and drawn nowhere: at the
// narrowest of each form, layout.desktop's 1280, where the navigation is beside the page and a table
// leaves out its wide columns, and layout.tablet's 768, where the navigation is behind its button
// and a table's row is a block. The workspaces' table ran 100 px past its panel at 1280 until it did.
// So is one in a window wide enough for the root to grow (layout.root), at a monitor's 1974 and at 2560,
// and one whose reader asked their browser for text of 20 px.
for (const [px, own] of [[1280, 16], [768, 16], [1974, 16], [2560, 16], [1440, 20]]) {
	await page.setViewportSize({ width: px, height: 900 });
	const at = `${px} px${own === 16 ? '' : `, a reader's ${own}`}`;
	const before = problems.length;
	for (const screen of screens) {
		await open(`screen=${screen}&width=${px}&theme=light`);
		// A person's own size is what 100% is, which a page has no way to set: the root is as if it were.
		if (own !== 16) await page.evaluate((own) => { document.documentElement.style.fontSize = `max(${own}px, min(1vw, ${own * 1.125}px))`; }, own);
		const { out } = await page.evaluate(read, '#frame');
		problems.push(...out.map((f) => `${screen} at ${at}: ${f}`));
	}
	console.log(`${at}: ${problems.length > before ? `${problems.length - before} problems` : `the ${screens.length} screens hold`}, none drawn`);
}
// What a hand does to the surfaces, on each screen as it opens: a typed-name confirmation's verb
// waits for the exact name; a verb with aria-expanded opens what it controls in place with the focus on
// its first field, or on Cancel in a confirmation with none, or keeps the focus where it has neither,
// and stays under the pointer as it opens a confirmation; Tab from the last thing in what it opened leaves it; and Discard or Cancel, or the verb
// where there is neither, closes it and gives the focus back to the verb, a row then saying what is
// saved, as Escape does in a confirmation. And each level is drawn somewhere.
await page.setViewportSize({ width: 1440, height: 900 });
const levels = new Set();
for (const screen of screens) {
	await open(`screen=${screen}&theme=light`);
	const before = problems.length;
	for (const level of await page.$$eval('#frame .row-confirm', (cs) => cs.map((c) => c.dataset.level))) levels.add(level);
	// What is in another, a team in a team, before what it is in: each is left closed.
	const ids = (await page.$$eval('#frame [aria-controls][aria-expanded]', (vs) => vs.filter((v) => v.getClientRects().length).map((v) => v.getAttribute('aria-controls')))).reverse();
	for (const id of ids) {
		const verb = `#frame [aria-controls="${id}"]`;
		const now = () => page.evaluate(([v, id]) => {
			const b = document.querySelector(v), region = document.getElementById(id), at = document.activeElement;
			const field = region.querySelector('input, select, textarea'), first = field ?? region.querySelector('[data-close]');
			const row = region.closest('.row-editor');
			return { open: b.getAttribute('aria-expanded') === 'true', shown: region.getClientRects().length > 0, first: field ? 'its first field' : first ? 'Cancel' : 'the verb',
				top: Math.round(b.getBoundingClientRect().top + scrollY), asks: !!region.querySelector('.row-confirm'),
				focus: at === b ? 'the verb' : at === first ? (field ? 'its first field' : 'Cancel') : region.contains(at) ? 'inside it' : `${at.tagName.toLowerCase()} "${(at.textContent || at.getAttribute('aria-label') || '').trim().slice(0, 24)}"`,
				name: b.textContent.trim() || b.getAttribute('aria-label'), word: b.textContent.trim(), editor: !!row && !b.hasAttribute('data-make'),
				drafted: !!row && !row.classList.contains('draft-row') && (row.querySelector(':scope > .row2 .draft-says')?.getClientRects().length ?? 0) > 0 };
		}, [verb, id]);
		const close = async (s, escape) => {
			const cancel = await page.$(`#${id} [data-close]:not([disabled])`);
			await (escape ? page.keyboard.press('Escape') : cancel ? cancel.click() : page.click(verb));
			const after = await now();
			if (after.open || after.shown || after.focus !== 'the verb') problems.push(`${screen}: closing what "${s.name}" opened leaves it ${after.shown ? 'shown' : 'hidden'}, the focus on ${after.focus}`);
			if (cancel && after.editor && (after.drafted || after.word !== 'Edit')) problems.push(`${screen}: Discard on "${s.name}" leaves its row ${after.drafted ? 'saying Draft' : `with ${after.word}`}, not saying what is saved with Edit`);
		};
		let s = await now();
		if (s.open) await close(s);
		const { top } = await now();
		await page.click(verb);
		s = await now();
		if (!s.open || !s.shown) problems.push(`${screen}: pressing "${s.name}" does not open what it controls`);
		else if (s.focus !== s.first) problems.push(`${screen}: pressing "${s.name}" puts the focus on ${s.focus}, not ${s.first}`);
		if (s.asks) {
			if (Math.abs(s.top - top) > 1) problems.push(`${screen}: "${s.name}" moves ${s.top - top} px as it opens a confirmation`);
			await close(s, true);
			if (!(await now()).open) await page.click(verb);
			for (const name of await page.$$eval(`#${id} input[data-name]`, (is) => is.map((i) => i.dataset.name))) {
				const field = `#${id} input[data-name="${name}"]`;
				const waits = () => page.$eval(field, (i) => i.closest('.row-confirm').querySelector('[data-confirm]').disabled);
				await page.fill(field, name.slice(0, -1));
				if (!(await waits())) problems.push(`${screen}: the verb that wants "${name}" runs for "${name.slice(0, -1)}"`);
				await page.fill(field, name);
				if (await waits()) problems.push(`${screen}: the verb that wants "${name}" still waits once it is typed`);
				await page.fill(field, '');
			}
		}
		await page.evaluate((id) => [...document.getElementById(id).querySelectorAll('a[href], button:not([disabled]), input, select, textarea')].filter((el) => el.getClientRects().length).at(-1)?.focus(), id);
		await page.keyboard.press('Tab');
		const tab = await now();
		if (['inside it', 'its first field', 'Cancel'].includes(tab.focus)) problems.push(`${screen}: Tab from the end of what "${s.name}" opened stays in it`);
		await close(s);
	}
	console.log(`${screen}: ${ids.length ? `${ids.length} surfaces opened and closed in place` : 'opens nothing in place'}${problems.length > before ? `, ${problems.length - before} problems` : ''}`);
}
for (const level of ['none', 'consequences', 'typed-name']) if (!levels.has(level)) problems.push(`no screen draws a confirmation at the level ${level}`);

// What moves when motion is not reduced: the title's cursor, by the name [motion] gives it, and done
// within 5 s.
await page.emulateMedia({ reducedMotion: 'no-preference' });
await page.setViewportSize({ width: 1440, height: 900 });
for (const screen of screens) {
	await open(`screen=${screen}&theme=light`);
	const moving = await page.evaluate(motion);
	for (const m of moving) {
		if (m.name !== 'spin-blink') problems.push(`${screen}: ${m.name} moves, and only the title's cursor, spin-blink, does`);
		else if (!(m.duration * m.iterations < 5000)) problems.push(`${screen}: ${m.name} runs ${m.iterations} times of ${m.duration} ms, 5 s or longer`);
	}
	if (!moving.some((m) => m.name === 'spin-blink')) problems.push(`${screen}: spin-blink does not run`);
	console.log(`${screen}: moves ${[...new Set(moving.map((m) => m.name))].join(' and ')}`);
}

// A card under the pointer stays where it is: one that rose left a pointer resting on its foot, fell
// back under it, and rose again. The pointer is in its middle here, since on the foot a card that
// rises may be read once it has fallen back.
await open('screen=workspaces&theme=light');
const hovered = page.locator('#frame .card').nth(1);
await hovered.scrollIntoViewIfNeeded();
const rest = await hovered.boundingBox();
await page.mouse.move(rest.x + rest.width / 2, rest.y + rest.height / 2);
await page.waitForTimeout(300);
const under = await hovered.boundingBox();
if (['x', 'y', 'width', 'height'].some((k) => under[k] !== rest[k])) problems.push(`a card moves under the pointer: from ${rest.y} to ${under.y} px`);

// The viewer's control: a click on a screen, a width and a theme draws that screen at that width in
// that theme, and another screen keeps them.
await page.setViewportSize({ width: 1600, height: 1000 });
await page.goto('http://127.0.0.1:4331/target.html');
await page.waitForSelector('body[data-ready="1"]');
await page.click('button[data-screen="workspace"]');
await page.click('button[data-width="phone"]');
await page.click('button[data-theme="dark"]');
const drawn = await page.evaluate(() => [document.querySelector('#frame h1').textContent, document.getElementById('frame').getBoundingClientRect().width, document.documentElement.dataset.theme]);
if (drawn.join() !== 'payments-refunds_,390,dark') problems.push(`the viewer drew ${drawn.join(', ')}, not payments-refunds at 390 px in dark`);
await page.click('button[data-screen="admin-runners"]');
const runners = await page.evaluate(() => [document.querySelector('#frame h1').textContent, document.getElementById('frame').getBoundingClientRect().width, document.documentElement.dataset.theme]);
if (runners.join() !== 'Runners_,390,dark') problems.push(`the viewer drew ${runners.join(', ')}, not Runners at 390 px in dark`);
// The other pages this repository publishes draw in the same faces from the same sheet.
for (const other of ['index.html', 'five-seconds.html', 'recognition.html', 'screens.html']) {
	await page.goto(`http://127.0.0.1:4331/${other}`, { waitUntil: 'load' });
	await page.evaluate(() => document.fonts.ready);
	const out = await page.evaluate(faces, 'body');
	problems.push(...out.map((f) => `${other}: ${f}`));
	console.log(`${other}: ${out.length ? `${out.length} problems with its faces` : 'every text in the palette\'s faces, each loaded'}`);
}
// The tests draw the target's screens: the five-second test Workspaces in either theme, and the
// recognition test three screens without the mark or the name, in the brand and in grey. Each is
// held to what a view of the target is, and the recognition test's to naming nothing of the
// product in a word or a picture: the answer it counts as naming it is one with "spin" in it.
// In grey a screen keeps every rule but the cyan and the faces, which are what it takes away.
const tests = [
	...['dark', 'light'].map((theme) => [`five-seconds.html?show=${theme}`, theme, true]),
	...['workspaces', 'admin-overview', 'admin-runners'].flatMap((screen) => ['dark', 'light'].flatMap((mode) => ['brand', 'neutral'].map((drawing) =>
		[`recognition.html?show=${screen}&drawing=${drawing}&mode=${mode}`, mode, drawing === 'brand']))),
];
for (const [url, theme, branded] of tests) {
	await page.goto(`http://127.0.0.1:4331/${url}`, { waitUntil: 'load' });
	await page.evaluate(() => document.fonts.ready);
	const { out, fills } = await page.evaluate(read, '.view .app');
	if (branded) {
		out.push(...(await page.evaluate(faces, '.view')));
		fillLine(url, theme, fills);
	}
	if (url.startsWith('recognition')) out.push(...(await page.evaluate(() => {
		const view = document.querySelector('.view');
		return [...(view.textContent.match(/\S*spin\S*/gi) ?? []).map((w) => `names the product: "${w}"`), ...[...view.querySelectorAll('img')].map((img) => `shows ${img.getAttribute('src')}`)];
	})));
	problems.push(...out.map((f) => `${url}: ${f}`));
	console.log(`${url}: ${out.length ? `${out.length} problems` : `the target's screen${branded ? ', in the palette\'s faces' : ', in grey'}`}`);
}
await finish();
