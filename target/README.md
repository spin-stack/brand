# The console's destination

`target.html` draws eleven screens of Spinbox's console in light and dark, each whole, at a desktop's 1440 px and a phone's 390 px: Workspaces, a workspace, a new project, a new registry, Settings, the Overview, Runners, Network, Jobs, Logs and the Audit log, and each one's other views (13). A screen here is a page the dashboard has, with its sections in its order and its words, so an image and a shot of the app can be put side by side. How each looks is decided here, and what a page holds is decided in the app: where the two differ, the app's page is what this draws next. The console is `lab.css`, `lab.js` and the world in `world.js`, which the laboratory and its two tests draw too; `target.html` is the viewer.

The decisions below are what the images hold; git has how each was reached.

## Decisions

The operator chose three things on 2026-12-04: Geist and Geist Mono are the faces; light's primary is the deep cyan `#0A6FA3` under a white label, at 5.50:1, and dark's is its own accent, both `--spin-accent`; and the destination is the prototype of that day, whose language every screen is drawn in. On 2026-12-05 the operator chose that the console edits, makes and confirms where its object is, and never in a dialog (spin-stack/brand#87): decisions 14 to 21. The page draws only `--spin-*` tokens and the Lucide icons the dashboard ships (`icons/lucide.js`, pinned in `versions.yaml`).

1. A page is the navigation, a bar and the page. The navigation is the person's work, Workspaces and Agents, then their teams, each folded in place, with the teams under it and its projects. In Administration it is the installation's places instead, and the place the person is in lists its pages. Administration and Settings are at its foot, over the person. The bar holds where the person is and the theme.
2. A page's head counts what it lists in the label rank ("7 workspaces in 4 projects", "3 runners"), then gives its title in the title rank with a cursor that blinks three times as the page arrives, then its line. What the page does is on the right, its filled button last but for a menu. Its views, when it has them, are tabs under it.
3. A page's verdict is on the spot (`--spin-spot-*`), the one plane that is dark in either theme, lit from two corners by what it says, and the only one with a texture, its grid. The spot holds the verdict, what explains it, a strip with a segment for each thing the page counts, and the figures it counts; a figure with no state is an amount, in the spot's text. It holds no control. The strip is at the other end of the eyebrow, which counts what it shows, and only from five segments: fewer have no shape, and the figures say them. A spot is one height, 154 px, whatever it says: an eyebrow, a line of verdict and two of what explains it.
4. A card is only what needs the person, under "Needs you", and each card carries its next step: a link that says where it goes, or a button that answers. A card alone is no wider than a panel's least. Everything else is a row:
	- what an agent left to review with its state's mark, its name over why it is there, and where it is;
	- a workspace, a runner or a check with its state's chip;
	- a setting or a fact as its name over one muted line that says what it governs or why, with its value on the right and then what changes it, in a slot of its own, so that a panel's values end on one line;
	- an event as its clock time, what it happened to, and what.
5. A row's next step is at its end: at most one outlined button, a verb in accent_text, and its menu. A verb that takes something away turns to error under the pointer. A running workspace's verb is Suspend, in its row and in its page's head; Stop is in its menu.
6. One filled button per view, in its page's head, and one in an open confirmation: its verb (18). Workspaces' is New workspace, or Try again when they did not load, a workspace's is Open in VS Code while it runs and what brings it back at rest (Resume, or Start), Runners' is Add a runner, Network's is New policy, and a new project's is Create project. Settings, the Overview, Jobs and Logs have none.
7. Selected, and where you are, is one tint, `--spin-selected`, with its word in accent_text: the navigation's current page, with a short bar of the accent at its edge (a page inside a place, and the project the person is in, are named in accent_text without the tint), a page's current tab, the place on a page, and a selected row with a 3 px edge in the accent. A selected card is its 2 px accent edge only. Every word on the tint keeps its colour.
8. A page says what is true of what it shows. Workspaces' verdict names the failed machine, and a workspace's says whether what wants the person stops it. The Overview does not call the fleet fine while only a degraded runner takes work. No failure reason is cut off, and a path breaks only after a slash.
9. Type is palette.toml's ranks (`--spin-rank-*`), each set whole. Text is 13 px or more, except the label rank and a key's cap. A control's key is on its cap only while Alt is held, and always in its `aria-keyshortcuts`. The mono is for ids, commands, paths and clock times, and an id never breaks at its hyphens.
10. A status is a colour and a shape. At rest is two states in one colour: suspended, with its memory, is two bars, and stopped, with its disk only, is a ring; neither is called the other, in a chip, a verdict or an event. A machine's last hour is drawn in its row as GetWorkspaceUsage gives it, and what a runner holds is a meter in its state's colour, whose track shows with nothing held.
11. One thing moves on its own, and stops within 5 s: the title's cursor (`--spin-blink`). A card under the pointer takes a deeper shadow and does not move. Under reduced motion nothing moves.
12. A frame has four forms by its width, and nothing is cut off in any. From 1440 px, the width the images are drawn at, it is everything. Below that, a table leaves out its wide columns: a workspace's Where, which its own page says. Below `layout.desktop` (1280), the navigation is behind its button and a table's row is a block. Below `layout.tablet` (768), the frame is a phone: every section is one column, a row's value goes under its name, no key is shown, and every control is at least `--spin-target-touch` high.
13. The views are what the dashboard has. Workspaces has one list, by project, All clear, with a stop asked in a row, Loading, the frame before the session is known, a list that did not load, and Keys shown, which is Alt held with a card selected. A workspace is running, with its menu open, a port drafted, who reaches a port edited, asked to stop, suspended, stopped or being read, and at rest its verdict says what is kept and its page draws no use. A new project is open or refused. Settings has its keys, or a revoke asked. The Overview has its problems, or one's impact and evidence open. Runners has the fleet, or a revoke asked. Network's views are the phases of an edit, and a policy not applied yet. Jobs has its list, or a run asked, and Logs the newest records, or a search with its syntax open.
14. An action happens where its object is, and a screen never chooses its surface: it declares the action, and one of five components in `lab.js` draws it. The console opens no dialog but the one that says the session ended.
	- `rowEditor`: the row opens into its editor under it - a network policy, a published port;
	- `rowEditor` of a thing not made yet (`made`), a draft row in its list - a new policy, a new port;
	- `formPage`: a page of its own, for what a row cannot hold - a new project;
	- `rowConfirm`: a confirmation under its row, at one of three levels (20);
	- `disclosure`: help that opens beside its field and keeps what was typed - the search syntax on Logs, and what a network policy is on a new project.
15. A draft is drawn from one edit, spin's `Edit<T>` (spin-stack/spin#2474): what the server confirmed, the draft over it, and its phase - idle, editing, saving, failed or conflict; `lab.js` says what each draws. A draft lasts while the person moves in the console and not across a reload, and several may be open, one per object. Discard restores what is saved, a refused save keeps its values, and a conflict puts the server's value beside the draft's at each field it changed, with Review where Save was, so nothing is overwritten.
16. Draft, saved and applied are three words. A draft says so in the label rank on the selected tint: "New · not created yet" on a thing not made, "Draft · not saved" while its editor is open (not "not applied", which is what a saved policy the runners have not taken says beside it), "Draft" and Resume once it is closed; a form page says a reload discards it. A network policy is Applied when each runner that is connected runs it as it is declared, and otherwise "Not applied yet".
17. The object stays in view while it is edited, confirmed and answered: the editor or the confirmation opens under its row, under the row's name and state. An editor is the page's plane with a 3 px accent edge; what it means is said in words above the buttons, and the foot says what the verb does: "Save sends it to the runners". A confirmation waits for an answer, so it is the first thing seen on its page: a slab over the panel on `--spin-shadow-overlay`, with an edge all round and a notch to what it acts on, on `--spin-selected` in the accent, or on `--spin-confirm-danger` in destructive when it takes something away. Its row stays as it was, since what it says is what the answer needs, and nothing dims the page.
18. A verb in place is outlined, since several may be open: Save, Create, Publish and Review. A confirmation's verb is filled, in the accent, or in destructive when it takes something away, and it is the one fill in its slab. Cancel is an outlined button before it, never a word alone. A form page's Create is filled, as its page's one fill.
19. A refused field says why at the field, with a summary over the form when several are refused, each a link to its field, and the focus on the first. A verb that opens a surface carries `aria-expanded`; opening puts the focus on the first field, or on Cancel in a confirmation with none, closing gives it back to the verb, and nothing traps Tab. A verb stays under the pointer as it opens a confirmation, and Escape leaves one as Cancel does.
20. A confirmation is the least its action needs. None: a reversible action is done, and its row says the result and the verb that takes it back (a cordon, and Activate; a suspend, and Resume). Consequences: what it does, and what it touches where that is more than a sentence, with Cancel beside its verb (running a job now; revoking an API key; stopping a workspace, which takes what its processes hold, says what is gone and what is kept, and names Suspend as what keeps its processes). Typed-name only for what cannot be undone and reaches wide - revoking a runner, deleting a team, force-deleting a workspace, deleting all: its verb waits for the exact name, as its outline until then, and it names the safer thing ("Cordon instead").
21. On a phone a surface's fields stack, its foot's buttons share the width, a row's verb and its menu wrap together, and nothing scrolls sideways.
22. No control is the browser's own. A choice, a checkbox, a radio or a switch, is empty in an input's edge until it is made, and then in the accent with a mark in it: a tick, a bar for some of what it stands for, a dot, a knob at the other end with a tick in it. The mark says it and the colour does not have to. One that cannot be changed keeps its mark, in `border_strong` on a disabled field's ground. What a field holds beside its words is a control icon in the muted colour, 12 px from its edge: a select's chevron, a search's glass and the cross that clears it. A number has no arrows, which the keys still step, and a file's name follows the button that picks it. What most leave as it is is folded under a line that says how it is. They are on Settings (switches), the Audit log (checkboxes, selects, a search), a workspace's port (radios), a new project (selects, numbers, a fold) and a new registry (files).
23. What is being read holds the place it will take, with a bar where each line of words will be, at that line's height, and nothing moves in it. Before the session is known there is the frame alone: the mark, the bar, and bars where the navigation will name what the person may open. A page whose object is not read has its title, which the link to it said, and its views. A verdict's skeleton is the spot itself with bars in it, so its answer moves nothing under it at a desktop's width; on a phone, where words wrap, it holds two lines of verdict and three of what explains it.

### Departures from the prototype, and why

- **No Inbox** (2026-12-25). The prototype's list of tasks and its inspector are not in the app: what an agent asks is a card on Workspaces and is answered in its chat, and what it left is To review, under them.
- **One fill per view.** The create action is words, with no plus icon, as palette.toml says the primary action is words alone.
- **The spot's strip is on its eyebrow's line** (2026-12-25), and not under its words. There it made a spot 134 to 183 px tall by what it said, and the page under one being read jumped as it was answered.
- **The spot holds no control.** Its figures are not buttons and do not light under the pointer, and a list that did not load puts Try again in the page's head.
- **Figures are not zero-padded** ("4", not "04"). A workspace's name on its card is in the mono, since it is an id.
- **Type follows the ranks.** A card's title is the name rank (14). 700 is 600, and the prototype's 12 px metadata is 13, the mono at the body's size.
- **Planes rest off the page** (2026-12-25, which ends "planes are flat"). A card and a panel carry `--spin-shadow-card`, the spot the deeper `--spin-shadow-spot`, a button and a filter's option in force `--spin-shadow-control`, each per theme (`[elevation]`). In dark, where a shadow is black on near-black, a plane is told by the light along its top edge, and the spot by the mark's blue on the page under it. A menu floats on `--spin-shadow-overlay`.
- **A card under the pointer does not move.** Its shadow deepens to `--spin-shadow-lift` and its edge firms to `border`. One that rose 2 px left a pointer resting on its foot, fell back under it and rose again.
- **A field has a ground of its own** (`--spin-field`) under `border_strong`, at 3:1: a step past its panel in dark, white in light. One that cannot be typed into steps back to `--spin-field-disabled`, in `border` and the muted colour.
- **The spot is lit by what it says** (`[glow]`): from where its verdict begins, the accent when nothing waits (`--spin-spot-glow`), the mark's blue when something does (`--spin-spot-glow-warning`) and error when something failed (`--spin-spot-glow-error`); and the mark's blue from behind its last figure. Each is gone before the middle. The checker holds its words where each light is strongest.
- **The filled button has a sheen and a halo** (`--spin-action-sheen`, `--spin-shadow-action`): a pixel of light at its top edge, white under it that is gone at its foot, and its own colour beneath it. A view has one, so nothing else on a page is lit in the accent but a calm spot.
- **The person's avatar is colourful for its own sake** (`[avatar]`, `--spin-avatar`): their initials in white, held at 4.5:1 on every stop, in a thin ring. It says who, never a state.
- **A chip is a pill,** its mark in the middle of its round end. With the corner of a button it looked like one.
- **One left edge.** What a card, a row, a table and a toolbar say begins at one x, 20 px from the panel's edge, and what ends a row ends its words at the same inset.
- **A table's head has a ground of its own,** the page's, as a group's head in it has.
- **A meter that warns is amber** (`--spin-warning-fill`), since the warning's ink as a fill in light is brown. No amber is 3:1 on the track, so the fill ends in 2 px of the ink, which is.
- **A machine's last hour fades to its floor.** The area of what it used is deepest under its line and gone at the bottom, the line's joins are round, and now is a point in a ring.
- **Tints are palette.toml's.** A chip is its colour at 12%, not 13%, which light's warning on a badge over a raised surface would not hold. The spot's colours are palette.toml's, and the idle segment is `spot_muted`.
- **Motion stops.** The mark that breathes, the shimmer and the flash on a changed step are dropped.
- **Nothing is cut off.** A table's agent cell wraps rather than ending in an ellipsis.
- **Sizes are tokens.** The corners are `--spin-radius-*` (4, 6, 8) where the prototype had 7 and 9, the spaces are `--spin-space-*`, and the sidebar is `--spin-sidebar-app` (240).
- **The mark is Spinbox's** (`logos/mark-clear-256.png`), not a stand-in. Icons are Lucide's own drawings at its stroke of 2.
- **Every width holds.** The prototype is drawn at 1440 px; at 1280, with the navigation beside it, the workspaces' table ran 100 px past its panel and cut off each row's next step. Below 1440 Where is left out, and below `layout.desktop` the navigation goes behind its button and a table's rows become blocks.
- **Added:** the phone's menu button and touch targets; a "By project" toggle in the table's tools, so the view is reachable from the page; and the Loading and did-not-load views. Trash is a button and not an underlined link.
- **Dropped:** the version line under the person's name in the navigation.

### Departures from the concept of 2026-12-05, and why

- **No context rail.** The concept set a rail of context beside each page's editor. What it said is in the editor, as what the edit means and what its verb does, so the object and its consequence are read in one place; a form page's rail is only where its sections are.
- **No Applied without data behind it.** The concept marked a saved policy applied. A runner reports the policies it installed on its heartbeat, so a policy is Applied only when the runners run it, and "Not applied yet" otherwise; a runner that is not connected is named in the verdict, not counted.
- **A confirmation is a slab, not the page's plane** (2026-12-25). On the page's plane with a 3 px edge, darker than its row, with an outlined verb and Cancel as a word, it was lost in the page. Two others were tried: the row and its question as one flat band, which greyed the row's chip and read as a row that failed, and a plane of the spot's ink, which in light read as a second spot and in dark as nothing.
- **Save is outlined.** Several editors may be open at once and a view has one fill, so the concept's filled Save is outlined, and only a form page's Create is filled.
- **Draft is a word on the selected tint.** A colour of its own would read as a state, and a draft is not one: the label says in words what is not done yet.
- **What it means is above the buttons.** The verb is read after its consequence, and the foot says what it changes.
- **Help is inside the panel it helps,** between the query and the records, so the query and its syntax are read together and the query stays in its field.
- **Its faces and colours are not taken.** The console's are palette.toml's, and its records are what spin's API gives: a job's last runs, a log's severity, a runner's state.

## The patterns

`dist/patterns.json` is what spin's dashboard is held to: for each pattern of the console, the style Chromium computes for it in light and in dark, at 1440 px and the comfortable density, with the faces loaded. `target/shoot.mjs` says which element of which screen each pattern is (`patterns`) and what it is read at (`properties`). The values are `getComputedStyle`'s own strings. The dashboard draws the same patterns with its components, reads them the same way, and fails on a difference it does not explain.

A pattern is read where the console puts it, so what it inherits is the console's:

- `rank-verdict` and `rank-figure` are on the spot, in its text, which is light in either theme. The figure is an amount, which has no state.
- `rank-body` is a fact's value under a problem's card. No element is of that class: the frame sets the rank, and text with no rank of its own is in it.
- `spot-say` is the block of the spot with its verdict, which carries the grid; the light under it is `spot`'s own.
- `spot` is one with nothing waiting, and `spot-warning` and `spot-error` are the other two lights. `spot-error` is a page that did not load, so its edge is error's too.
- `chip`, `meter-track` and `meter-fill` are in the state that is fine, `ok`. `meter-fill-warning` is the one that warns, amber to its last 2 px.
- `menu` is an open one, on the overlay's plane, and `menu-item` a verb in it at rest.
- `tab` and `tab-current` are two of an object's tabs, which are drawn as the navigation's items are but for the accent at the current one's edge.
- `table-head` is a head in the middle of its row, since the first and the last are inset from the panel's edge.
- `filter` is a list's filter, and `filter-option` and `filter-current` two of its options.
- `card-hover` is a card with the pointer on it, read under reduced motion as the rest are: its shadow and its edge.
- What a name says after its pattern is done to the element before it is read: `-hover` and `-focus-visible` are the pointer and the keyboard's focus on it, `-disabled` disables it, and before those `:pressed`, `:checked`, `:indeterminate`, `:invalid` and `:read-only` say it of it. No screen has to draw each form for it to be held.
- `switch`, `checkbox` and `radio` are each off, and `:checked` on. `switch-knob`, `checkbox-mark` and `radio-mark` are what is drawn in them, the last two the `::after` of the box, and `file-button` a file field's `::file-selector-button`: the rest of a control is its element's own style.
- `input` is a form's text field, `input-search` a list's, `input-select` a select and `input-file` a file's. `search-glass`, `select-chevron` and `unfold-chevron` are the icons beside their words. `input-disabled` is one held while its save is in flight, and one that is disabled is drawn the same.
- `button-danger` is the verb of a confirmation that takes something away: a typed-name one's, once the name is typed. It is filled in destructive (18), at rest, as every button here is.
- `confirm` is the slab of a confirmation that takes nothing away and `confirm-danger` of one that does, `confirm-ask` its question, `confirm-verb` the filled verb of the first, and `confirm-cancel` the way out of either.
- `kbd` is the cap on an outlined button while Alt is held. On the filled one it takes the fill's label.
- `card-selected` is the card the keys are on, read in the same view.
- `height` is there only for a button, the avatar, a chip, a key hint and a meter's track.

## The world

Every screen is one installation at one moment, 14:10:00 on 2026-12-05, and `world.js` holds it: the person, their teams, the workspaces, what each agent does, the runners, the policies, the drafts, the keys, the jobs and the logs, each fact once. It is data and nothing else, with no markup, no DOM and no import, and its times are minutes before the clock, or after it. `lab.js` says each in words and draws it.

The fixtures behind the preview of spin's dashboard are the same world, answered by its API, so that a page drawn here and the app's own can be compared. A test there can import `world.js` at the commit it pins and hold its fixtures to it: a name, a state, a time or a figure that differs is one of the two having moved.

## Rerun the shooter

`task target` builds the shooter's image (`target/Dockerfile`: the Playwright image `versions.yaml` pins, with playwright-core installed from `target/pnpm-lock.yaml` through Socket Firewall), serves the repository to its Chromium, writes `dist/patterns.json` and `target/<screen>[.<view>][.phone].<theme>.png`, and checks the rules above. The run prints one line per image and ends with `no problems`. `task target:check`, which Gate runs, also fails when an image it draws is not the one committed: the shooter is the same byte for byte from run to run and machine to machine, so a difference is a change nobody redrew. `task check` fails when `dist/patterns.json` is not what the shooter reads now (`task patterns:check` alone, in seconds). The shooter exits 1 on any of these:

- a colour written in the page rather than taken from a `--spin-*` token, or a token `dist/tokens.css` does not declare;
- text under 13 px other than the label rank or a key's cap;
- a key's cap drawn while Alt is not held, or a control with a key and no cap while it is;
- a view without one spot, or with two, but for the frame before the session is known; a spot of another height at 1440 px than its skeleton's; or a strip in it of fewer than five;
- a card outside "Needs you", or one without its next step;
- two filled buttons in one view outside its open confirmations, a filled button whose label is under 4.5:1, or a light fill that is not the cyan, or destructive on a verb that takes something away;
- text cut off, or text, a control or a drawing that runs past its box or the page's edge, at either width or at 1280 and 768 px, which are checked and not drawn;
- a machine's last hour drawn at another width than `--spin-usage-width`;
- text in neither of the palette's faces, a face that did not load, or a weight `fonts/` does not ship, on any screen or on the other pages this repository publishes;
- anything that moves other than the title's cursor, one that runs 5 s or longer, or one that moves under reduced motion;
- a card that moves under the pointer;
- a viewer that does not draw the screen, the width and the theme that a person clicks;
- a screen of `five-seconds.html` or `recognition.html`, each opened with `?show=`, that fails a rule above for a view - in the recognition test's grey, all but the cyan and the faces, which it takes away - or a recognition screen with "spin" in its text or the mark in it;
- a dialog on any screen but the console's sign-out, the one that says the session ended;
- a draft that does not say so in words (16), or a form page that does not say a reload discards it;
- an edit drawn otherwise than its phase (15): saving whose button does not say so and takes a second press; refused without the server's words at each field, a summary when there are several, and the focus on the first; a conflict without the server's value beside the draft, and Review;
- a confirmation at none of the three levels or not holding what its level asks (20), one filled anywhere but at its verb, an irreversible and wide verb at a level under typed-name, or a level drawn on no screen;
- a typed-name verb that a name one letter short enables, or the exact name does not;
- a verb with `aria-expanded` that does not open what it controls with the focus on its first field or on Cancel (19), that moves as it opens a confirmation, whose Tab is trapped in it, or whose Discard or Cancel, or Escape in a confirmation, does not close it and give the focus back, the row saying what is saved again;
- a pattern of `dist/patterns.json` that its screen does not draw.

Open `target.html` in a browser to switch screen, view, width and theme by hand. `?screen=workspaces&state=project&width=phone&theme=dark` opens one directly, and `width=1024` draws the frame at any width in px.
