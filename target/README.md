# The console's destination

`target.html` draws ten screens of Spinbox's console in light and dark, each whole, at a desktop's 1440 px and a phone's 390 px: the Inbox, Workspaces, a workspace, a new project, Settings, the Overview, Runners, Network, Jobs and Logs, with the Inbox's and Workspaces' other views, a workspace as a stop is asked, in its row and on its page, and at rest, a key as its revoke is asked, and Network's and a new project's in each phase of an edit. They are the destination. Every later migration of spin's dashboard is measured against these images, and a screen is done when it matches its image. The console is `lab.css` and `lab.js`, which the laboratory and its two tests draw too; `target.html` is the viewer.

The decisions below are what the images hold; git has how each was reached.

## Decisions

The operator chose three things on 2026-12-04: Geist and Geist Mono are the faces; light's primary is the deep cyan `#0A6FA3` under a white label, at 5.50:1, and dark's is its own accent, both `--spin-accent`; and the destination is the prototype of the Inbox and Workspaces of that day, whose language the other screens are drawn in. On 2026-12-05 the operator chose that the console edits, makes and confirms where its object is, and never in a dialog (spin-stack/brand#87): decisions 14 to 21. The page draws only `--spin-*` tokens and the Lucide icons the dashboard ships (`icons/lucide.js`, pinned in `versions.yaml`).

1. A page is the navigation, a bar and the page. The bar holds where the person is, the theme, and the page's one way to make something, when it has one.
2. A page's head counts what it lists in the label rank ("14 tasks", "3 runners"), then gives its title in the title rank with a cursor that blinks three times as the page arrives, then its line. Whatever else it does is on the right. Its views, when it has them, are tabs under it.
3. A page's verdict is on the spot (`--spin-spot-*`), the one plane that is dark in either theme, lit from two corners by what it says, and the only one with a texture, its grid. The spot holds the verdict, what explains it, a segment for each thing the page counts, and the figures it counts; a figure with no state is an amount, in the spot's text. It holds no control.
4. A card is only what needs the person, under "Needs you", and each card carries its next step: a link that says where it goes, or a button that answers. A card alone is no wider than a panel's least. Everything else is a row:
	- a task with its state's tile;
	- a workspace, a runner or a check with its state's chip;
	- a setting or a fact as its name over one muted line that says what it governs or why, with its value and what changes it on the right;
	- an event as its clock time, what it happened to, and what.
5. A row's next step is at its end: at most one outlined button, a verb in accent_text, and its menu. A verb that takes something away turns to error under the pointer. A running workspace's verb is Suspend, in its row and in its page's head; Stop is in its menu.
6. One filled button per view, and one in an open confirmation: its verb (18). The Inbox's is Approve in the inspector, so New task is outlined. Workspaces' is New workspace, a workspace's is Open in VS Code while it runs and what brings it back at rest (Resume, or Start), Runners' is Add a runner, Network's is New policy, and a new project's is Create project. Settings, the Overview, Jobs and Logs have none.
7. Selected, and where you are, is one tint, `--spin-selected`, with its word in accent_text: the navigation's current page, with a short bar of the accent at its edge, a page's current tab, the place on a page, and a selected row with a 3 px edge in the accent. A selected card is its 2 px accent edge only. Every word on the tint keeps its colour.
8. A page says what is true of what it shows. The Inbox's verdict names the oldest task. Workspaces' verdict names the failed machine. The Overview does not call the fleet fine while only a degraded runner takes work. No failure reason is cut off, and a path breaks only after a slash.
9. Type is palette.toml's ranks (`--spin-rank-*`), each set whole. Text is 13 px or more, except the label rank and a key hint. The mono is for ids, commands, paths and clock times, and an id never breaks at its hyphens.
10. A status is a colour and a shape. At rest is two states in one colour: suspended, with its memory, is two bars, and stopped, with its disk only, is a ring; neither is called the other, in a chip, a verdict or an event. A machine's last hour is drawn in its row as GetWorkspaceUsage gives it, and what a runner holds is a meter in its state's colour, whose track shows with nothing held.
11. Two things move on their own, each stopping within 5 s: the title's cursor (`--spin-blink`) and a working task's mark (`--spin-breathe`). A card under the pointer takes a deeper shadow and does not move. Under reduced motion nothing moves.
12. A frame has four forms by its width, and nothing is cut off in any. From 1440 px, the width the images are drawn at, it is everything. Below that, a table leaves out its wide columns: a workspace's Where, which its own page says. Below `layout.desktop` (1280), the navigation is behind its button and a table's row is a block. Below `layout.tablet` (768), the frame is a phone: every section is one column, a row's value goes under its name, there are no key hints, and every control is at least `--spin-target-touch` high.
13. The views are what the dashboard has. The Inbox has its tasks, All clear, Loading and an Inbox that did not load. Workspaces has one list, by project, or with a stop asked in a row. Settings has its keys, or a revoke asked. A workspace is running, with its menu open, asked to stop, suspended or stopped, and at rest its verdict says what is kept and its page draws no use. Network's views are the phases of an edit, and a new project's are open and refused.
14. An action happens where its object is, and a screen never chooses its surface: it declares the action, and one of five components in `lab.js` draws it. The console opens no dialog but the one that says the session ended.
	- `rowEditor`: the row opens into its editor under it - a network policy, a published port;
	- `rowEditor` of a thing not made yet (`made`), a draft row in its list - a new policy, a new port;
	- `formPage`: a page of its own, for what a row cannot hold - a new project;
	- `rowConfirm`: a confirmation under its row, at one of three levels (20);
	- `disclosure`: help that opens beside its field and keeps what was typed - the search syntax on Logs.
15. A draft is drawn from one edit, spin's `Edit<T>` (spin-stack/spin#2474): what the server confirmed, the draft over it, and its phase - idle, editing, saving, failed or conflict; `lab.js` says what each draws. A draft lasts while the person moves in the console and not across a reload, and several may be open, one per object. Discard restores what is saved, a refused save keeps its values, and a conflict puts the server's value beside the draft's at each field it changed, with Review where Save was, so nothing is overwritten.
16. Draft, saved and applied are three words. A draft says so in the label rank on the selected tint: "New · not created yet" on a thing not made, "Draft · not saved" while its editor is open (not "not applied", which is what a saved policy the runners have not taken says beside it), "Draft" and Resume once it is closed; a form page says a reload discards it. A network policy is Applied when the runners run its revision, and otherwise "Not applied yet", with the revision they run.
17. The object stays in view while it is edited, confirmed and answered: the editor or the confirmation opens under its row, under the row's name and state. An editor is the page's plane with a 3 px accent edge; what it means is said in words above the buttons, and the foot says what the verb does: "Save makes revision 9 of the fleet's policies". A confirmation waits for an answer, so it is the first thing seen on its page: a slab over the panel on `--spin-shadow-overlay`, with an edge all round and a notch to what it acts on, on `--spin-selected` in the accent, or on `--spin-confirm-danger` in destructive when it takes something away. Its row stays as it was, since what it says is what the answer needs, and nothing dims the page.
18. A verb in place is outlined, since several may be open: Save, Create, Publish and Review. A confirmation's verb is filled, in the accent, or in destructive when it takes something away, and it is the one fill in its slab. Cancel is an outlined button before it, never a word alone. A form page's Create is filled, as its page's one fill.
19. A refused field says why at the field, with a summary over the form when several are refused, each a link to its field, and the focus on the first. A verb that opens a surface carries `aria-expanded`; opening puts the focus on the first field, or on Cancel in a confirmation with none, closing gives it back to the verb, and nothing traps Tab. A verb stays under the pointer as it opens a confirmation, and Escape leaves one as Cancel does.
20. A confirmation is the least its action needs. None: a reversible action is done, and its row says the result and the verb that takes it back (a cordon, and Activate; a suspend, and Resume). Consequences: what it does, and what it touches where that is more than a sentence, with Cancel beside its verb (running a job now; revoking an API key; stopping a workspace, which takes what its processes hold, says what is gone and what is kept, and names Suspend as what keeps its processes). Typed-name only for what cannot be undone and reaches wide - revoking a runner, deleting a team, force-deleting a workspace, deleting all: its verb waits for the exact name, as its outline until then, and it names the safer thing ("Cordon instead").
21. On a phone a surface's fields stack, its foot's buttons share the width, a row's verb and its menu wrap together, and nothing scrolls sideways.

### Departures from the prototype, and why

- **One fill per view.** New task and a card's Approve are outlined, since the Inbox's fill is the inspector's Approve. The create action is words and its key, with no plus icon, as palette.toml says the primary action is words alone.
- **The selected card answers.** Its foot holds Approve and Deny in place of its link and its workspace, which the prototype cut off.
- **The spot holds no control.** Its figures are not buttons and do not light under the pointer, and an Inbox that did not load puts Try again in the page's head.
- **Figures are not zero-padded** ("8", not "08"), and a task named in a verdict is in the sans, since it is a title and not an id. A workspace's name on its card is in the mono, since it is an id.
- **Type follows the ranks.** The inspector's title is the section rank (16, sans), not 19 px mono. A card's title is the name rank (14). 700 is 600, and the prototype's 12 px metadata is 13, the mono at the body's size.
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
- **Tints are palette.toml's.** A tile is its colour at 12%, not 13%, which light's warning on a badge over a raised surface would not hold. The spot's colours are palette.toml's, and the idle segment is `spot_muted`.
- **Motion stops.** A working task's mark breathes twice when its step changes, not forever. The shimmer and the flash on a changed step are dropped.
- **Nothing is cut off.** A table's agent cell wraps to two lines rather than ending in an ellipsis.
- **Sizes are tokens.** The corners are `--spin-radius-*` (4, 6, 8) where the prototype had 7 and 9, the spaces are `--spin-space-*`, and the sidebar is `--spin-sidebar-app` (240).
- **The mark is Spinbox's** (`logos/mark-clear-256.png`), not a stand-in. Icons are Lucide's own drawings at its stroke of 2.
- **Every width holds.** The prototype is drawn at 1440 px; at 1280, with the navigation beside it, the workspaces' table ran 100 px past its panel and cut off each row's next step. Below 1440 Where is left out, and below `layout.desktop` the navigation goes behind its button and a table's rows become blocks.
- **Added:** the phone's menu button and touch targets; a "By project" toggle in the table's tools, so the view is reachable from the page; the Loading and did-not-load views; and the inspector's four answers on two rows (approve or deny, then snooze or done), which do not fit one at 400 px. Trash is a button and not an underlined link.
- **Dropped:** the version line under the person's name in the navigation.

### Departures from the concept of 2026-12-05, and why

- **No context rail.** The concept set a rail of context beside each page's editor. What it said is in the editor, as what the edit means and what its verb does, so the object and its consequence are read in one place; a form page's rail is only where its sections are.
- **No Applied without data behind it.** The concept marked a saved policy applied. A runner reports the revision it installed on its heartbeat, so a policy is Applied only when the runners run it, and "Not applied yet" with the revision they run otherwise; a runner that is not connected is named in the verdict, not counted.
- **A confirmation is a slab, not the page's plane** (2026-12-25). On the page's plane with a 3 px edge, darker than its row, with an outlined verb and Cancel as a word, it was lost in the page. Two others were tried: the row and its question as one flat band, which greyed the row's chip and read as a row that failed, and a plane of the spot's ink, which in light read as a second spot and in dark as nothing.
- **Save is outlined.** Several editors may be open at once and a view has one fill, so the concept's filled Save is outlined, and only a form page's Create is filled.
- **Draft is a word on the selected tint.** A colour of its own would read as a state, and a draft is not one: the label says in words what is not done yet.
- **What it means is above the buttons.** The verb is read after its consequence, and the foot says what it changes ("Create makes revision 9").
- **Help is inside the panel it helps,** between the query and the records, so the query and its syntax are read together and the query stays in its field.
- **Its faces and colours are not taken.** The console's are palette.toml's, and its records are what spin's API gives: a job's last runs, a log's severity, a runner's state.

## The patterns

`dist/patterns.json` is what spin's dashboard is held to: for each pattern of the console, the style Chromium computes for it in light and in dark, at 1440 px and the comfortable density, with the faces loaded. `target/shoot.mjs` says which element of which screen each pattern is (`patterns`) and what it is read at (`properties`). The values are `getComputedStyle`'s own strings. The dashboard draws the same patterns with its components, reads them the same way, and fails on a difference it does not explain.

A pattern is read where the console puts it, so what it inherits is the console's:

- `rank-verdict` and `rank-figure` are on the spot, in its text, which is light in either theme. The figure is an amount, which has no state.
- `rank-body` is a fact's value in the inspector. No element is of that class: the frame sets the rank, and text with no rank of its own is in it.
- `spot-say` is the block of the spot with its verdict, which carries the grid; the light under it is `spot`'s own.
- `spot` is one with nothing waiting, and `spot-warning` and `spot-error` are the other two lights. `spot-error` is a page that did not load, so its edge is error's too.
- `chip`, `meter-track` and `meter-fill` are in the state that is fine, `ok`. `meter-fill-warning` is the one that warns, amber to its last 2 px.
- `menu` is an open one, on the overlay's plane, and `menu-item` a verb in it at rest.
- `tab` and `tab-current` are two of an object's tabs, which are drawn as the navigation's items are but for the accent at the current one's edge.
- `table-head` is a head in the middle of its row, since the first and the last are inset from the panel's edge.
- `filter` is a list's filter, and `filter-option` and `filter-current` two of its options.
- `card-hover` is a card with the pointer on it, read under reduced motion as the rest are: its shadow and its edge.
- `input` is a form's text field, and not a list's search field (`.input`), which is drawn in the muted colour and holds a key hint. `input-disabled` is one held while its save is in flight, and one that is disabled is drawn the same.
- `button-danger` is the verb of a confirmation that takes something away: a typed-name one's, once the name is typed. It is filled in destructive (18), at rest, as every button here is.
- `confirm` is the slab of a confirmation that takes nothing away and `confirm-danger` of one that does, `confirm-ask` its question, `confirm-verb` the filled verb of the first, and `confirm-cancel` the way out of either.
- `kbd` is the hint on an outlined button. On the filled one it takes the fill's label.
- `height` is there only for a button, the avatar, a chip, a key hint and a meter's track.

## Rerun the shooter

`task target` builds the shooter's image (`target/Dockerfile`: the Playwright image `versions.yaml` pins, with playwright-core installed from `target/pnpm-lock.yaml` through Socket Firewall), serves the repository to its Chromium, writes `dist/patterns.json` and `target/<screen>[.<view>][.phone].<theme>.png`, and checks the rules above. The run prints one line per image and ends with `no problems`. `task target:check`, which Gate runs, also fails when an image it draws is not the one committed: the shooter is the same byte for byte from run to run and machine to machine, so a difference is a change nobody redrew. `task check` fails when `dist/patterns.json` is not what the shooter reads now (`task patterns:check` alone, in seconds). The shooter exits 1 on any of these:

- a colour written in the page rather than taken from a `--spin-*` token, or a token `dist/tokens.css` does not declare;
- text under 13 px other than the label rank or a key hint;
- a view without one spot, or with two;
- a card outside "Needs you", or one without its next step;
- two filled buttons in one view outside its open confirmations, a filled button whose label is under 4.5:1, or a light fill that is not the cyan, or destructive on a verb that takes something away;
- text cut off, or text, a control or a drawing that runs past its box or the page's edge, at either width or at 1280 and 768 px, which are checked and not drawn;
- a machine's last hour drawn at another width than `--spin-usage-width`;
- text in neither of the palette's faces, a face that did not load, or a weight `fonts/` does not ship, on any screen or on the other pages this repository publishes;
- anything that moves other than the title's cursor and a working task's mark, either of them running 5 s or longer, or either moving under reduced motion;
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
