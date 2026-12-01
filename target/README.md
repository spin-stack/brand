# The console's destination

`target.html` draws six screens of Spinbox's console whole, each a 1440x900 desktop in light and dark. They are the destination. Every later migration of spin's dashboard is measured against these twelve images, and a screen is done when it matches its image.

Two directions were drawn on 2026-12-01 and judged by a blind council. Direction A (`target/direction-a`) won 18 of 24 pairs. The operator chose A as the base and took three pieces of direction B (`target/direction-b`). The decisions below are final.

## Decisions, 2026-12-01

1. Direction A is the base for all six screens: the Inbox, Workspaces, a workspace, Settings, the admin Overview and Runners. What won stays:
	- A verdict line opens each page.
	- Actions sit on the rows, and each problem's actions sit in its header.
	- Runners keeps Drain and Cordon on its rows, and its "What changed" log.
	- Settings warns of the API key that runs out today.
2. From B, two pieces of layout:
	- The workspace page opens with B's verdict block. Each thing that wants the person has its own line and its own button.
	- The "Needs you" rows of Workspaces carry real buttons (Start again, Open request, Wake), and both of its tables have B's Agent column.
3. The primary action in light is the brand's cyan deepened, `#0A6FA3`, under a white label. The label measures 5.50:1. Dark keeps `--spin-accent`. `target.html` writes the cyan once, as `--primary`. That is the value palette.toml's `[light]` accent takes in phase 1.
4. A settings row or a detail row is a name over one muted line that says what it governs or why. It is 52 px high, and its value or control is on the right. The detail rows are the workspace page's facts and, on a runner's own page, a runner's facts. Long lists stay one line at 36 px: the Inbox, Workspaces and Runners.
5. The council's findings in A are fixed:
	- The Inbox's verdict names the oldest task, "Bump the kernel config, failed 1 h ago". A said "the oldest has waited 4 min" above a 1 h row.
	- The Overview's fleet no longer says "0 serving" beside a green capacity line. Runners says "1 takes work: builder, degraded, none healthy". Capacity is amber: 4 GB free, so a 16 GB workspace no longer fits.
	- No failure reason is cut off. The Inbox drops the token count from its rows, since the inspector has it. A task's message follows its title in the same cell, so the kernel panic reads in full.

These stay as they were already fixed:

- Four ranks of type: 24/600, 16/600, 14/500, and 13/400 muted.
- A grey page with white panels.
- One filled button per view.
- A status is a colour and a shape.
- Mono for ids, commands and clock times.
- `--spin-*` tokens only, plus the one cyan.
- Inter and JetBrains Mono from `fonts/`.

## Rerun the shooter

Run this from the repository's root. It serves the repository to Chromium in Playwright's image, writes `target/<screen>.<theme>.png`, and checks the rules above.

```sh
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/deps \
	-v "$PWD":/work -v "${DEPS:-/var/tmp/target-deps}":/deps \
	mcr.microsoft.com/playwright:v1.65.1-noble \
	sh -c 'cd /deps && { [ -d node_modules/playwright-core ] || npm i --no-save playwright-core@1.65.1; } && node /work/target/shoot.mjs'
```

The first run installs `playwright-core` into `$DEPS`. The run prints one line per image and ends with `no problems`. It exits 1 on any of these:

- a colour other than a `--spin-*` token, or the cyan written more than once;
- text under 13 px other than a column head;
- two filled buttons in one view;
- a filled button whose label is under 4.5:1, or a light fill that is not the cyan;
- a pane that runs past the fold, or text that a row cuts off;
- a face that did not load, or an image that is not 1440x900;
- a viewer that does not draw the screen and theme that a person clicks.

Open `target.html` in a browser to switch screen and theme by hand. `?screen=workspace&theme=dark` opens one directly.
