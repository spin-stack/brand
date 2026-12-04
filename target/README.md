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
3. The primary action in light is the brand's cyan deepened, `#0A6FA3`, under a white label. The label measures 5.50:1. Dark keeps `--spin-accent`. Replaced on 2026-12-04 in how it is written, not in its colour: palette.toml's `[light]` accent is that cyan now, so `target.html` draws it as `--spin-accent` and writes no colour of its own.
4. A settings row or a detail row is a name over one muted line that says what it governs or why. It is 52 px high, and its value or control is on the right. The detail rows are the workspace page's facts and, on a runner's own page, a runner's facts. Long lists stay one line at 36 px: the Inbox, Workspaces and Runners.
5. The council's findings in A are fixed:
	- The Inbox's verdict names the oldest task, "Bump the kernel config, failed 1 h ago". A said "the oldest has waited 4 min" above a 1 h row.
	- The Overview's fleet no longer says "0 serving" beside a green capacity line. Runners says "1 takes work: builder, degraded, none healthy". Capacity is amber: 4 GB free, so a 16 GB workspace no longer fits.
	- No failure reason is cut off. The Inbox drops the token count from its rows, since the inspector has it. A task's message follows its title in the same cell, so the kernel panic reads in full.

These stay as they were already fixed:

- Four ranks of type: 24/600, 16/600, 14/500, and 13/400 muted. Replaced on 2026-12-04 for the Inbox and Workspaces (below); the other four screens keep them until those two are judged.
- A grey page with white panels. Replaced on 2026-12-04 for the Inbox and Workspaces: they have a third plane, the spot.
- One filled button per view.
- A status is a colour and a shape.
- Mono for ids, commands and clock times.
- `--spin-*` tokens only.
- Inter and JetBrains Mono from `fonts/`.

## Decisions, 2026-12-04

The Inbox and Workspaces are redrawn so that each page has a focal point and a range of type, from the concepts of 2026-12-04. Their content, groups, row actions and keyboard hints are as they were. The frame takes `.ranks` on these two screens only, so the other four images are unchanged.

1. A page's type is palette.toml's six ranks and its figure (`[type].rank`, `--spin-rank-*`), each set whole from its six variables: the title in the mono at 40 px over an eyebrow in the label rank that counts what the page lists ("14 tasks", "7 workspaces in 4 projects"); the verdict at 20/600; a section's heading at 16/600; a row's name at 14/500; the body at 13/400; a figure in the mono at 24/600; the label, the mono at 11 px and 500, uppercase and tracked, for column heads, the sidebar's group and the figures' captions.
2. The verdict is on the spot (`--spin-spot-*`): one plane a page has that is not its own, dark in either theme. It holds the verdict and what explains it, then the counts the page computes, one figure for each group or filter the page already has (the Inbox's Needs you, Working and Asleep; Workspaces' Running, Stopped and Failed). It holds no control, and a state on it is dark's colour. Workspaces' filters keep their marks and words and lose their counts, which the spot now says.
3. A row's state is a chip: its mark on its tint (`--spin-*-badge`) with its word beside it in the text's colour. The inspector's state is the same chip.
4. A selected row is `--spin-row-selected` with an edge in the accent, and every word on it is in the text's colour.
5. The Inbox's folded groups, Snoozed and Done, share one line, and its inspector is 368 px, so that the list keeps to the fold under the taller head.

## Rerun the shooter

Run this from the repository's root. It serves the repository to Chromium in Playwright's image, writes `target/<screen>.<theme>.png`, and checks the rules above.

```sh
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/deps \
	-v "$PWD":/work -v "${DEPS:-/var/tmp/target-deps}":/deps \
	mcr.microsoft.com/playwright:v1.65.1-noble \
	sh -c 'cd /deps && { [ -d node_modules/playwright-core ] || npm i --no-save playwright-core@1.65.1; } && node /work/target/shoot.mjs'
```

The first run installs `playwright-core` into `$DEPS`. The run prints one line per image and ends with `no problems`. It exits 1 on any of these:

- a colour written in the page rather than taken from a `--spin-*` token;
- text under 13 px other than the label rank, or a column head on a screen the ranks have not reached;
- a screen on the ranks without one spot, or with two;
- two filled buttons in one view;
- a filled button whose label is under 4.5:1, or a light fill that is not the cyan;
- a pane that runs past the fold, or text that a row cuts off;
- a face that did not load, the mono's title and label among them on a screen on the ranks, or an image that is not 1440x900;
- a viewer that does not draw the screen and theme that a person clicks.

Open `target.html` in a browser to switch screen and theme by hand. `?screen=workspace&theme=dark` opens one directly.
