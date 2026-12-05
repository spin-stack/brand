# The console's destination

`target.html` draws six screens of Spinbox's console in light and dark, each whole, at a desktop's 1440 px and a phone's 390 px: the Inbox, Workspaces, a workspace, Settings, the Overview and Runners, and the Inbox's and Workspaces' other views. They are the destination. Every later migration of spin's dashboard is measured against these images, and a screen is done when it matches its image. The console is `lab.css` and `lab.js`, which the laboratory and its two tests draw too; `target.html` is the viewer.

The decisions below are what the images hold; git has how each was reached.

## Decisions

The operator chose three things on 2026-12-04: Geist and Geist Mono are the faces; light's primary is the deep cyan `#0A6FA3` under a white label, at 5.50:1, and dark's is its own accent, both `--spin-accent`; and the destination is the prototype of the Inbox and Workspaces of that day, whose language the other four screens are drawn in. The page draws only `--spin-*` tokens and the Lucide icons the dashboard ships (`icons/lucide.js`, pinned in `versions.yaml`).

1. A page is the navigation, a bar and the page. The bar holds where the person is, the theme, and the page's one way to make something, when it has one.
2. A page's head counts what it lists in the label rank ("14 tasks", "3 runners"), then gives its title in the title rank with a cursor that blinks three times as the page arrives, then its line. Whatever else it does is on the right. Its views, when it has them, are tabs under it.
3. A page's verdict is on the spot (`--spin-spot-*`), the one plane that is dark in either theme and the only one with a texture, its grid. The spot holds the verdict, what explains it, a segment for each thing the page counts, and the figures it counts; a figure with no state is an amount, in the spot's text. It holds no control.
4. A card is only what needs the person, under "Needs you", and each card carries its next step: a link that says where it goes, or a button that answers. A card alone is no wider than a panel's least. Everything else is a row:
	- a task with its state's tile;
	- a workspace, a runner or a check with its state's chip;
	- a setting or a fact as its name over one muted line that says what it governs or why, with its value and what changes it on the right;
	- an event as its clock time, what it happened to, and what.
5. A row's next step is at its end: at most one outlined button, a verb in accent_text, and its menu. A verb that takes something away turns to error under the pointer.
6. One filled button per view. The Inbox's is Approve in the inspector, so New task is outlined. Workspaces' is New workspace, a workspace's is Open in VS Code, and Runners' is Add a runner. Settings and the Overview have none.
7. Selected, and where you are, is one tint, `--spin-selected`, with its word in accent_text: the navigation's current page, a page's current tab, the place on a page, and a selected row with a 3 px edge in the accent. A selected card is its 2 px accent edge only. Every word on the tint keeps its colour.
8. A page says what is true of what it shows. The Inbox's verdict names the oldest task. Workspaces' verdict names the failed machine. The Overview does not call the fleet fine while only a degraded runner takes work. No failure reason is cut off, and a path breaks only after a slash.
9. Type is palette.toml's ranks (`--spin-rank-*`), each set whole. Text is 13 px or more, except the label rank and a key hint. The mono is for ids, commands, paths and clock times, and an id never breaks at its hyphens.
10. A status is a colour and a shape. A machine's last hour is drawn in its row as GetWorkspaceUsage gives it, and what a runner holds is a meter in its state's colour.
11. Two things move on their own, each stopping within 5 s: the title's cursor (`--spin-blink`) and a working task's mark (`--spin-breathe`). Under reduced motion nothing moves.
12. A frame has four forms by its width, and nothing is cut off in any. From 1440 px, the width the images are drawn at, it is everything. Below that, a table leaves out its wide columns: a workspace's Where, which its own page says. Below `layout.desktop` (1280), the navigation is behind its button and a table's row is a block. Below `layout.tablet` (768), the frame is a phone: every section is one column, a row's value goes under its name, there are no key hints, and every control is at least `--spin-target-touch` high.
13. The views are what the dashboard has. The Inbox has its tasks, All clear, Loading and an Inbox that did not load. Workspaces has one list, or by project.

### Departures from the prototype, and why

- **One fill per view.** New task and a card's Approve are outlined, since the Inbox's fill is the inspector's Approve. The create action is words and its key, with no plus icon, as palette.toml says the primary action is words alone.
- **The selected card answers.** Its foot holds Approve and Deny in place of its link and its workspace, which the prototype cut off.
- **The spot holds no control.** Its figures are not buttons and do not light under the pointer, and an Inbox that did not load puts Try again in the page's head.
- **Figures are not zero-padded** ("8", not "08"), and a task named in a verdict is in the sans, since it is a title and not an id. A workspace's name on its card is in the mono, since it is an id.
- **Type follows the ranks.** The inspector's title is the section rank (16, sans), not 19 px mono. A card's title is the name rank (14). 700 is 600, and the prototype's 12 px metadata is 13, the mono at the body's size.
- **Planes are flat.** No card or panel has a shadow, and an input's edge is `border_strong`, at 3:1.
- **Tints are palette.toml's.** A tile is its colour at 12%, not 13%, which light's warning on a badge over a raised surface would not hold. The spot's colours are palette.toml's, and the idle segment is `spot_muted`.
- **Motion stops.** A working task's mark breathes twice when its step changes, not forever. The shimmer and the flash on a changed step are dropped.
- **Nothing is cut off.** A table's agent cell wraps to two lines rather than ending in an ellipsis.
- **Sizes are tokens.** The corners are `--spin-radius-*` (4, 6, 8) where the prototype had 7 and 9, the spaces are `--spin-space-*`, and the sidebar is `--spin-sidebar-app` (240).
- **The mark is Spinbox's** (`logos/mark-clear-256.png`), not a stand-in. Icons are Lucide's own drawings at its stroke of 2.
- **Every width holds.** The prototype is drawn at 1440 px; at 1280, with the navigation beside it, the workspaces' table ran 100 px past its panel and cut off each row's next step. Below 1440 Where is left out, and below `layout.desktop` the navigation goes behind its button and a table's rows become blocks.
- **Added:** the phone's menu button and touch targets; a "By project" toggle in the table's tools, so the view is reachable from the page; the Loading and did-not-load views; and the inspector's four answers on two rows (approve or deny, then snooze or done), which do not fit one at 400 px. Trash is a button and not an underlined link.
- **Dropped:** the version line under the person's name in the navigation.

## Rerun the shooter

Run this from the repository's root. It serves the repository to Chromium in Playwright's image, writes `target/<screen>[.<view>][.phone].<theme>.png`, and checks the rules above.

```sh
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/deps \
	-v "$PWD":/work -v "${DEPS:-/var/tmp/target-deps}":/deps \
	mcr.microsoft.com/playwright:v1.65.1-noble \
	sh -c 'cd /deps && { [ -d node_modules/playwright-core ] || npm i --no-save playwright-core@1.65.1; } && node /work/target/shoot.mjs'
```

The first run installs `playwright-core` into `$DEPS`. The run prints one line per image and ends with `no problems`. It exits 1 on any of these:

- a colour written in the page rather than taken from a `--spin-*` token, or a token `dist/tokens.css` does not declare;
- text under 13 px other than the label rank or a key hint;
- a view without one spot, or with two;
- a card outside "Needs you", or one without its next step;
- two filled buttons in one view, a filled button whose label is under 4.5:1, or a light fill that is not the cyan;
- text cut off, or text, a control or a drawing that runs past its box or the page's edge, at either width or at 1280 and 768 px, which are checked and not drawn;
- a machine's last hour drawn at another width than `--spin-usage-width`;
- text in neither of the palette's faces, a face that did not load, or a weight `fonts/` does not ship, on any screen or on the other pages this repository publishes;
- anything that moves other than the title's cursor and a working task's mark, either of them running 5 s or longer, or either moving under reduced motion;
- a viewer that does not draw the screen, the width and the theme that a person clicks;
- a screen of `five-seconds.html` or `recognition.html`, each opened with `?show=`, that fails a rule above for a view - in the recognition test's grey, all but the cyan and the faces, which it takes away - or a recognition screen with "spin" in its text or the mark in it.

Open `target.html` in a browser to switch screen, view, width and theme by hand. `?screen=workspaces&state=project&width=phone&theme=dark` opens one directly, and `width=1024` draws the frame at any width in px.
