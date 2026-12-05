# The console's destination

`target.html` draws Spinbox's console in light and dark. The Inbox and Workspaces are drawn as the prototype of 2026-12-04 draws them, each whole, at a desktop's 1440 px and a phone's 390 px, in each of its views. The workspace page, Settings, the Overview and Runners are drawn as they were on 2026-12-01, each a 1440x900 desktop. They are the destination. Every later migration of spin's dashboard is measured against these images, and a screen is done when it matches its image.

The decisions below are what the images hold; git has how each was reached.

## Decisions, 2026-12-04

The operator chose three things that day: Geist and Geist Mono are the faces; light's primary is the deep cyan `#0A6FA3` under a white label, at 5.50:1, and dark's is its own accent, both `--spin-accent`; and the destination is the prototype of the Inbox and Workspaces. This replaces the redraw of the two screens from that morning's concepts, which put the frame under `.ranks`. The Inbox and Workspaces draw only `--spin-*` tokens and the Lucide icons the dashboard ships (`icons/lucide.js`, pinned in `versions.yaml`).

1. A page is the navigation, a bar and the page. The bar holds where the person is, the theme, and the page's one way to make something.
2. A page's head counts what it lists in the label rank ("14 tasks", "7 workspaces in 4 projects"), then gives its title in the title rank with a cursor that blinks three times as the page arrives, then its line. Whatever else it does is on the right.
3. A page's verdict is on the spot (`--spin-spot-*`), the one plane that is dark in either theme and the only one with a texture, its grid. The spot holds the verdict, what explains it, a segment for each thing the page counts, and the figures it counts. It holds no control.
4. A card is only what needs the person, under "Needs you", and each card carries its next step: a link that says where it goes, or a button that answers. Everything else is a row. On the Inbox a task is a row with its state's tile. On Workspaces a workspace is a row with its state's chip, its last hour as GetWorkspaceUsage gives it, and at most one outlined button, a verb and its menu.
5. One filled button per view. The Inbox's is Approve in the inspector, so New task is outlined. Workspaces' is New workspace.
6. Selected, and where you are, is one tint, `--spin-selected`: the navigation's current page, and a selected row with a 3 px edge in the accent. A selected card is its 2 px accent edge only. Every word on the tint keeps its colour.
7. Type is palette.toml's ranks (`--spin-rank-*`), each set whole. Text is 13 px or more, except the label rank and a key hint.
8. Two things move on their own, each stopping within 5 s: the title's cursor (`--spin-blink`) and a working task's mark (`--spin-breathe`). Under reduced motion nothing moves.
9. Below `layout.tablet`, the frame is a phone. The navigation is behind its button, every section is one column, a table's row is a block, there are no key hints, and every control is at least `--spin-target-touch` high.
10. The views are what the dashboard has. The Inbox has its tasks, All clear, Loading and an Inbox that did not load. Workspaces has one list, or by project.

### Departures from the prototype, and why

- **One fill per view.** New task and a card's Approve are outlined, since the Inbox's fill is the inspector's Approve. The create action is words and its key, with no plus icon, as palette.toml says the primary action is words alone.
- **The selected card answers.** Its foot holds Approve and Deny in place of its link and its workspace, which the prototype cut off.
- **The spot holds no control.** Its figures are not buttons and do not light under the pointer, and an Inbox that did not load puts Try again in the page's head.
- **Figures are not zero-padded** ("8", not "08"), and a task named in a verdict is in the sans, since it is a title and not an id. A workspace's name on its card is in the mono, since it is an id.
- **Type follows the ranks.** The inspector's title is the section rank (16, sans), not 19 px mono. A card's title is the name rank (14). 700 is 600, and the prototype's 12 px metadata is 13, the mono at the body's size.
- **Planes are flat.** No card or panel has a shadow, and an input's edge is `border_strong`, at 3:1.
- **Tints are palette.toml's.** A tile is its colour at 12%, not 13%, which light's warning on a badge over a raised surface would not hold. The spot's colours are palette.toml's, and the idle segment is `spot_muted`.
- **Motion stops.** A working task's mark breathes twice when its step changes, not forever. The shimmer and the flash on a changed step are dropped.
- **Nothing is cut off.** A table's agent cell wraps to two lines rather than ending in an ellipsis, and a path in it breaks only after a slash.
- **Sizes are tokens.** The corners are `--spin-radius-*` (4, 6, 8) where the prototype had 7 and 9, the spaces are `--spin-space-*`, and the sidebar is `--spin-sidebar-app` (240).
- **The mark is Spinbox's** (`logos/mark-clear-256.png`), not a stand-in. Icons are Lucide's own drawings at its stroke of 2.
- **Added:** the phone's menu button and touch targets; a "By project" toggle in the table's tools, so the view is reachable from the page; the Loading and did-not-load views; and the inspector's four answers on two rows (approve or deny, then snooze or done), which do not fit one at 400 px. Trash is a button and not an underlined link.
- **Dropped:** the version line under the person's name in the navigation.

## Decisions, 2026-12-01

These hold for the workspace page, Settings, the Overview and Runners.

1. Every page opens with its verdict. Actions sit on the rows, and each problem's actions sit in its header.
	- The workspace page opens with a verdict block: each thing that wants the person has its own line and its own button.
	- Runners keeps Drain and Cordon on its rows, and its "What changed" log.
	- Settings warns of the API key that runs out today.
2. A settings row or a detail row is a name over one muted line that says what it governs or why. It is 52 px high, and its value or control is on the right. The detail rows are the workspace page's facts and, on a runner's own page, a runner's facts. Runners' list stays one line at 36 px.
3. A page says what is true of what it shows. The Overview's fleet does not say "0 serving" beside a green capacity line. Runners says "1 takes work: builder, degraded, none healthy". Capacity is amber: 4 GB free, so a 16 GB workspace no longer fits.
4. One filled button per view. A status is a colour and a shape. Mono for ids, commands and clock times. `--spin-*` tokens only.
5. They keep four sizes of type (24/600, 16/600, 14/500 and 13/400 muted) on a grey page with white panels. spin-stack/brand#79 redraws them in the language of 2026-12-04.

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
- text under 13 px other than the label rank or a key hint, or a column head on a screen of 2026-12-01;
- a view of the Inbox or Workspaces without one spot, or with two;
- a card outside "Needs you", or one without its next step;
- two filled buttons in one view, a filled button whose label is under 4.5:1, or a light fill that is not the cyan;
- text cut off, or text, a control or a drawing that runs past its box or the page's edge;
- a pane of a screen of 2026-12-01 that runs past the fold, or its image not 1440x900;
- text in neither of the palette's faces, a face that did not load, or a weight `fonts/` does not ship, on any screen or on the other pages this repository publishes;
- anything that moves other than the title's cursor and a working task's mark, either of them running 5 s or longer, or either moving under reduced motion;
- a viewer that does not draw the screen, the width and the theme that a person clicks.

Open `target.html` in a browser to switch screen, view, width and theme by hand. `?screen=workspaces&state=project&width=phone&theme=dark` opens one directly.
