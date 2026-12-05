// Shoots target.html: six screens in two themes at exactly 1440x900, into target/, and checks what
// the destination fixes. It exits 1 on any of these, after writing every image:
//   - a colour written in the page: every colour is a --spin-* token;
//   - text under 13 px other than the label rank (the mono, uppercase, at its size), or a column
//     head on a screen not yet redrawn on the ranks;
//   - two filled buttons in one view, or a fill whose label is under 4.5:1 (WCAG 2.2);
//   - light's fill not being the cyan, #0A6FA3;
//   - a screen redrawn on the ranks without one spot, or with two;
//   - a pane that runs past the fold, or text a row cuts off;
//   - text in neither of the palette's faces, a face that did not load or a weight fonts/ does not
//     ship, here or on the other pages this repository publishes;
//   - an image that is not 1440x900;
//   - a switcher that does not draw the screen and theme it is clicked to.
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

const html = await readFile(join(root, 'target.html'), 'utf8');
const problems = [];
// Colour is written where styles are: the stylesheet and style attributes, comments aside. A pull
// request's number in the copy (#1532) is not a colour.
const styles = [html.match(/<style>([\s\S]*?)<\/style>/)[1], ...[...html.matchAll(/style="([^"]*)"/g)].map((m) => m[1])].join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
const colours = styles.match(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/g) ?? [];
if (colours.length) problems.push(`colours that are not a token: ${colours.join(' ')}`);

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

const screens = ['inbox', 'workspaces', 'workspace', 'settings', 'admin-overview', 'admin-runners'];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
for (const screen of screens) {
	for (const theme of ['light', 'dark']) {
		await page.goto(`http://127.0.0.1:4331/target.html?screen=${screen}&theme=${theme}&bare`);
		await page.waitForSelector('body[data-ready="1"]');
		const read = await page.evaluate(() => {
			const out = [];
			const small = new Set();
			const ranked = document.getElementById('frame').classList.contains('ranks');
			const root = getComputedStyle(document.documentElement);
			const label = parseFloat(root.getPropertyValue('--spin-rank-label-size'));
			const first = (v) => v.split(',')[0].trim().replace(/^['"]|['"]$/g, '');
			const mono = first(root.getPropertyValue('--spin-font-mono'));
			for (const el of document.querySelectorAll('#frame *')) {
				if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
				const s = getComputedStyle(el);
				const size = parseFloat(s.fontSize);
				const isLabel = size === label && s.textTransform === 'uppercase' && first(s.fontFamily) === mono;
				if (size < 13 && !isLabel && !(!ranked && el.closest('.r.head'))) small.add(`${el.className || el.tagName}:${size}px "${el.textContent.trim().slice(0, 24)}"`);
			}
			const spots = document.querySelectorAll('#frame .spot').length;
			if (ranked && spots !== 1) out.push(`${spots} spots, where a page has one`);
			if (small.size) out.push(`under 13 px: ${[...small].join(', ')}`);
			const fills = [...document.querySelectorAll('#frame .btn.primary')];
			if (fills.length > 1) out.push(`${fills.length} filled buttons`);
			for (const pane of document.querySelectorAll('#frame .main:not(.split), #frame .list, #frame .insp, #frame .side')) {
				if (pane.scrollHeight > pane.clientHeight + 1) out.push(`${pane.className} runs ${pane.scrollHeight - pane.clientHeight} px past the fold`);
			}
			for (const el of document.querySelectorAll('#frame .trunc, #frame .r > *, #frame .dr, #frame .vb .top, #frame .spot > *')) {
				if (el.scrollWidth > el.clientWidth + 1 && !el.querySelector('.trunc')) out.push(`cut: "${el.textContent.trim().slice(0, 48)}", ${el.scrollWidth - el.clientWidth} px short`);
			}
			const fill = fills[0] && getComputedStyle(fills[0]);
			return { out, fill: fill && { bg: fill.backgroundColor, fg: fill.color } };
		});
		read.out.push(...(await page.evaluate(faces, '#frame')));
		problems.push(...read.out.map((f) => `${screen}.${theme}: ${f}`));
		const png = await page.screenshot({ path: join(root, 'target', `${screen}.${theme}.png`) });
		const [w, h] = [png.readUInt32BE(16), png.readUInt32BE(20)];
		if (w !== 1440 || h !== 900) problems.push(`${screen}.${theme}.png is ${w}x${h}`);
		let line = `target/${screen}.${theme}.png ${w}x${h}`;
		if (read.fill) {
			const ratio = contrast(read.fill.bg, read.fill.fg);
			line += `, its fill's label ${ratio.toFixed(2)}:1 (${read.fill.fg} on ${read.fill.bg})`;
			if (ratio < 4.5) problems.push(`${screen}.${theme}: the fill's label is ${ratio.toFixed(2)}:1`);
			if (theme === 'light' && read.fill.bg !== 'rgb(10, 111, 163)') problems.push(`${screen}.light: the fill is ${read.fill.bg}, not the cyan`);
		}
		console.log(line);
	}
}
// The viewer's control: a click on a screen and on a theme draws that screen in that theme.
await page.setViewportSize({ width: 1600, height: 1000 });
await page.goto('http://127.0.0.1:4331/target.html');
await page.waitForSelector('body[data-ready="1"]');
await page.click('button[data-screen="admin-runners"]');
await page.click('button[data-theme="dark"]');
const drawn = await page.evaluate(() => [document.querySelector('#frame h1').textContent, document.documentElement.dataset.theme]);
if (drawn.join() !== 'Runners,dark') problems.push(`the switcher drew ${drawn.join(' in ')}, not Runners in dark`);
// The other pages this repository publishes draw in the same faces from the same sheet.
for (const other of ['index.html', 'five-seconds.html', 'recognition.html', 'screens.html']) {
	await page.goto(`http://127.0.0.1:4331/${other}`, { waitUntil: 'load' });
	await page.evaluate(() => document.fonts.ready);
	const out = await page.evaluate(faces, 'body');
	problems.push(...out.map((f) => `${other}: ${f}`));
	console.log(`${other}: ${out.length ? `${out.length} problems with its faces` : 'every text in the palette\'s faces, each loaded'}`);
}
await browser.close();
server.close();
console.log(problems.length ? `\n${problems.join('\n')}` : '\nno problems');
process.exit(problems.length ? 1 : 0);
