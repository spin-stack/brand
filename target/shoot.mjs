// Shoots target.html into target/ and checks what the destination fixes. It exits 1 on any of these,
// after writing every image:
//   - a colour written in the page: every colour is a --spin-* token;
//   - a --spin-* token dist/tokens.css does not declare;
//   - text under 13 px other than the label rank (the mono, uppercase, at its size) or a key hint;
//   - two filled buttons in one view, or a fill whose label is under 4.5:1 (WCAG 2.2), or light's
//     fill not being the cyan, #0A6FA3;
//   - a view without one spot, or with two;
//   - a card outside a Needs you section, or one without its next step;
//   - text cut off, or text, a control or a drawing run past its box or the page's edge;
//   - a machine's last hour drawn at another width than --spin-usage-width;
//   - text in neither of the palette's faces, a face that did not load or a weight fonts/ does not
//     ship, here or on the other pages this repository publishes;
//   - anything that moves but the title's cursor and a working task's mark, either of them running
//     for 5 s or longer, or either moving when reduced motion is asked for;
//   - a viewer that does not draw the screen, the width and the theme a person clicks;
//   - a screen of the five-second or the recognition test that is not held to the above, or a
//     recognition screen that names the product in a word or shows its mark.
// Each screen is drawn whole, at 1440 and 390 px wide, and the Inbox and Workspaces in each view;
// an image is as tall as its page. Each is held, and not drawn, at 1280 and 768 px too.
// Run it in Playwright's image, from the repository's root:
//
//   docker run --rm --user "$(id -u):$(id -g)" -e HOME=/deps \
//     -v "$PWD":/work -v "${DEPS:-/var/tmp/target-deps}":/deps \
//     mcr.microsoft.com/playwright:v1.65.1-noble \
//     sh -c 'cd /deps && { [ -d node_modules/playwright-core ] || npm i --no-save playwright-core@1.65.1; } && node /work/target/shoot.mjs'
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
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
	for (const face of palette) if (![...used.keys()].some((key) => key.endsWith(` ${face}`))) out.push(`nothing is drawn in ${face}`);
	return out;
};

// What every view holds, run in the page on the console's frame: its text sizes, its one fill, its
// one spot, its cards and that nothing is cut off. The tokens are the frame's, which are the
// root's but in the recognition test's grey, which gives the frame faces of its own.
const read = (scope) => {
	const out = [];
	const frame = document.querySelector(scope);
	const root = getComputedStyle(frame);
	const label = parseFloat(root.getPropertyValue('--spin-rank-label-size'));
	const first = (v) => v.split(',')[0].trim().replace(/^['"]|['"]$/g, '');
	const mono = first(root.getPropertyValue('--spin-font-mono'));
	const own = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
	const small = new Set();
	for (const el of frame.querySelectorAll('*')) {
		if (!own(el) || !el.getClientRects().length) continue;
		const s = getComputedStyle(el);
		const size = parseFloat(s.fontSize);
		const inMono = first(s.fontFamily) === mono && size === label;
		const allowed = (inMono && s.textTransform === 'uppercase') || (inMono && el.closest('kbd'));
		if (size < 13 && !allowed) small.add(`${el.className || el.tagName}:${size}px "${el.textContent.trim().slice(0, 24)}"`);
	}
	if (small.size) out.push(`under 13 px: ${[...small].join(', ')}`);
	const fills = [...frame.querySelectorAll('.btn.primary')].filter((b) => b.getClientRects().length);
	if (fills.length > 1) out.push(`${fills.length} filled buttons: ${fills.map((b) => b.textContent.trim()).join(', ')}`);
	const fill = fills[0] && getComputedStyle(fills[0]);
	// A machine's last hour is drawn at the size its tokens give, which a rule for icons once took.
	const usage = parseFloat(root.getPropertyValue('--spin-usage-width'));
	for (const s of frame.querySelectorAll('svg.spark')) {
		const w = s.getBoundingClientRect().width;
		if (s.getClientRects().length && Math.abs(w - usage) > 0.5) out.push(`a last hour is ${w} px wide, not --spin-usage-width's ${usage}`);
	}
	const spots = frame.querySelectorAll('.spot').length;
	if (spots !== 1) out.push(`${spots} spots, where a page has one`);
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
	const boxes = '.card, .panel, .spot, .fig, .side, .bar, .head, .sec-head, td, th, .btn, .chip, kbd, .item, .fact, .seg, .input';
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
	for (const el of frame.querySelectorAll('.btn, .verb, .chip, .tile, kbd, .spark, .signal')) {
		if (!el.getClientRects().length) continue;
		const box = el.parentElement.closest('.card, .panel, .spot, .side, .bar') ?? frame;
		const [r, b] = [el.getBoundingClientRect(), box.getBoundingClientRect()];
		const name = el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24) || el.className.baseVal || el.className;
		if (r.right > b.right + 1 || r.left < b.left - 1) out.push(`past its box: "${name}" runs ${Math.round(Math.max(r.right - b.right, b.left - r.left))} px out of its ${box.className || box.tagName}`);
	}
	return { out, fill: fill && { bg: fill.backgroundColor, fg: fill.color } };
};

// What moves on the page, run in the page: each animation's name, how long it runs, and how often.
const motion = () => document.getAnimations().map((a) => {
	const t = a.effect.getComputedTiming();
	return { name: a.animationName ?? a.constructor.name, duration: t.duration, iterations: t.iterations };
});

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
const open = async (query) => {
	await page.goto(at(query));
	await page.waitForSelector('body[data-ready="1"]');
};
const fillLine = (name, theme, fill) => {
	if (!fill) return '';
	const ratio = contrast(fill.bg, fill.fg);
	if (ratio < 4.5) problems.push(`${name}: the fill's label is ${ratio.toFixed(2)}:1`);
	if (theme === 'light' && fill.bg !== 'rgb(10, 111, 163)') problems.push(`${name}: the fill is ${fill.bg}, not the cyan`);
	return `, its fill's label ${ratio.toFixed(2)}:1`;
};

// Each screen at each width, and the Inbox's and Workspaces' other views at a desktop's, drawn at its
// end state, as reduced motion asks for it. A screen's first view is the one it opens on.
const screens = ['inbox', 'workspaces', 'workspace', 'settings', 'admin-overview', 'admin-runners'];
const views = [
	...screens.flatMap((s) => [[s, '', 'desktop'], [s, '', 'phone']]),
	['inbox', 'clear', 'desktop'], ['inbox', 'loading', 'desktop'], ['inbox', 'error', 'desktop'], ['workspaces', 'project', 'desktop'],
];
await page.emulateMedia({ reducedMotion: 'reduce' });
for (const [screen, state, width] of views) {
	const px = width === 'phone' ? 390 : 1440;
	await page.setViewportSize({ width: px, height: 900 });
	for (const theme of ['light', 'dark']) {
		const name = [screen, state, width === 'phone' ? 'phone' : '', theme].filter(Boolean).join('.');
		await open(`screen=${screen}&width=${width}&theme=${theme}${state ? `&state=${state}` : ''}`);
		const { out, fill } = await page.evaluate(read, '#frame');
		out.push(...(await page.evaluate(faces, '#frame')));
		const still = await page.evaluate(motion);
		if (still.length) out.push(`moves under reduced motion: ${still.map((m) => m.name).join(', ')}`);
		problems.push(...out.map((f) => `${name}: ${f}`));
		const png = await page.screenshot({ path: join(root, 'target', `${name}.png`), fullPage: true });
		const [w, h] = [png.readUInt32BE(16), png.readUInt32BE(20)];
		if (w !== px) problems.push(`${name}.png is ${w} px wide, not ${px}`);
		console.log(`target/${name}.png ${w}x${h}${fillLine(name, theme, fill)}`);
	}
}
// Between the two widths an image is drawn at, a frame is held to the same and drawn nowhere: at the
// narrowest of each form, layout.desktop's 1280, where the navigation is beside the page and a table
// leaves out its wide columns, and layout.tablet's 768, where the navigation is behind its button
// and a table's row is a block. The workspaces' table ran 100 px past its panel at 1280 until it did.
for (const px of [1280, 768]) {
	await page.setViewportSize({ width: px, height: 900 });
	const before = problems.length;
	for (const screen of screens) {
		await open(`screen=${screen}&width=${px}&theme=light`);
		const { out } = await page.evaluate(read, '#frame');
		problems.push(...out.map((f) => `${screen} at ${px} px: ${f}`));
	}
	console.log(`${px} px: ${problems.length > before ? `${problems.length - before} problems` : `the ${screens.length} screens hold`}, none drawn`);
}
// What moves when motion is not reduced: the title's cursor and a working task's mark, each by the
// name [motion] gives it, and each done within 5 s.
await page.emulateMedia({ reducedMotion: 'no-preference' });
await page.setViewportSize({ width: 1440, height: 900 });
for (const screen of screens) {
	await open(`screen=${screen}&theme=light`);
	const moving = await page.evaluate(motion);
	for (const m of moving) {
		if (!['spin-blink', 'spin-breathe'].includes(m.name)) problems.push(`${screen}: ${m.name} moves, and [motion] names only spin-blink and spin-breathe`);
		else if (!(m.duration * m.iterations < 5000)) problems.push(`${screen}: ${m.name} runs ${m.iterations} times of ${m.duration} ms, 5 s or longer`);
	}
	const names = new Set(moving.map((m) => m.name));
	const want = screen === 'inbox' ? ['spin-blink', 'spin-breathe'] : ['spin-blink'];
	for (const n of want) if (!names.has(n)) problems.push(`${screen}: ${n} does not run`);
	console.log(`${screen}: moves ${[...names].join(' and ')}`);
}

// The viewer's control: a click on a screen, a width and a theme draws that screen at that width in
// that theme, and another screen keeps them.
await page.setViewportSize({ width: 1600, height: 1000 });
await page.goto('http://127.0.0.1:4331/target.html');
await page.waitForSelector('body[data-ready="1"]');
await page.click('button[data-screen="workspaces"]');
await page.click('button[data-width="phone"]');
await page.click('button[data-theme="dark"]');
const drawn = await page.evaluate(() => [document.querySelector('#frame h1').textContent, document.getElementById('frame').getBoundingClientRect().width, document.documentElement.dataset.theme]);
if (drawn.join() !== 'Workspaces_,390,dark') problems.push(`the viewer drew ${drawn.join(', ')}, not Workspaces at 390 px in dark`);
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
	...['inbox', 'workspaces', 'admin-overview'].flatMap((screen) => ['dark', 'light'].flatMap((mode) => ['brand', 'neutral'].map((drawing) =>
		[`recognition.html?show=${screen}&drawing=${drawing}&mode=${mode}`, mode, drawing === 'brand']))),
];
for (const [url, theme, branded] of tests) {
	await page.goto(`http://127.0.0.1:4331/${url}`, { waitUntil: 'load' });
	await page.evaluate(() => document.fonts.ready);
	const { out, fill } = await page.evaluate(read, '.view .app');
	if (branded) {
		out.push(...(await page.evaluate(faces, '.view')));
		fillLine(url, theme, fill);
	}
	if (url.startsWith('recognition')) out.push(...(await page.evaluate(() => {
		const view = document.querySelector('.view');
		return [...(view.textContent.match(/\S*spin\S*/gi) ?? []).map((w) => `names the product: "${w}"`), ...[...view.querySelectorAll('img')].map((img) => `shows ${img.getAttribute('src')}`)];
	})));
	problems.push(...out.map((f) => `${url}: ${f}`));
	console.log(`${url}: ${out.length ? `${out.length} problems` : `the target's screen${branded ? ', in the palette\'s faces' : ', in grey'}`}`);
}
await browser.close();
server.close();
console.log(problems.length ? `\n${problems.join('\n')}` : '\nno problems');
process.exit(problems.length ? 1 : 0);
