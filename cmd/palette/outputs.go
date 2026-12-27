package main

import (
	"encoding/json"
	"fmt"
	"math"
	"regexp"
	"slices"
	"sort"
	"strings"
)

// outputs are dist/'s files: one per place that draws Spinbox, each in the shape that place reads.
func outputs(p palette, results []result) (map[string][]byte, error) {
	dark, err := colors(p.Dark)
	if err != nil {
		return nil, err
	}
	light, err := colors(p.Light)
	if err != nil {
		return nil, err
	}
	term, err := p.Terminal.colors()
	if err != nil {
		return nil, err
	}
	files := map[string][]byte{}

	// Every output takes a shadow with its theme's own colours in it, and the mark's.
	mark, err := parseNamed(p.Brand)
	if err != nil {
		return nil, fmt.Errorf("brand: %w", err)
	}
	for _, s := range []*shade{&p.Elevation.Card, &p.Elevation.Lift, &p.Elevation.Spot, &p.Elevation.Control, &p.Elevation.Action} {
		s.Dark, s.Light = withColors(s.Dark, dark, mark), withColors(s.Light, light, mark)
	}
	j, err := json.MarshalIndent(map[string]any{
		"brand": p.Brand, "dark": hexes(dark), "light": hexes(light), "terminal": hexes(term), "chart": chartJSON(p.Chart),
		"tint": p.Tint, "type": p.Type, "layout": p.Layout, "controls": p.Controls, "confirm": p.Confirm, "glow": p.Glow, "elevation": p.Elevation, "avatar": p.Avatar, "motion": p.Motion,
	}, "", "  ")
	if err != nil {
		return nil, err
	}
	files["tokens.json"] = append(j, '\n')
	files["tokens.css"] = []byte(tokensCSS(p, dark, light))
	files["starlight.css"] = []byte(starlightCSS(p, dark, light))
	files["dashboard.css"] = []byte(dashboardCSS(p, dark, light))
	files["t3code.css"] = []byte(t3codeCSS(p, dark, light, term))
	files["fonts.css"] = []byte(fontsCSS(p))
	files["perception.js"] = []byte(perceptionJS(results))
	files["simulate.svg"] = []byte(simulateSVG())
	return files, nil
}

const header = "/* Written by `task palette` from palette.toml (spin-stack/brand). Edit palette.toml, not this file. */\n"

// chartJSON is the chart's colours as tokens.json carries them: the series in their order, and
// each status by name, in the case palette.toml writes them.
func chartJSON(c chart) map[string]any {
	series := make([]string, 0, len(c.Series))
	for _, s := range c.Series {
		series = append(series, strings.ToUpper(s))
	}
	return map[string]any{
		"series": series, "good": strings.ToUpper(c.Good),
		"warning": strings.ToUpper(c.Warning), "critical": strings.ToUpper(c.Critical),
	}
}

// shadowVars is a theme's elevations as --<prefix>-<what>: what lifts a menu or a dialog, what a
// card and a panel, a card under the pointer and the spot rest on, a button's pixel of depth, and
// the filled button's.
func shadowVars(p palette, prefix string, isDark bool) string {
	e := p.Elevation
	var b strings.Builder
	for _, v := range []struct {
		name string
		s    shade
	}{
		{"overlay", shade{Dark: e.Dark, Light: e.Light}}, {"card", e.Card}, {"lift", e.Lift},
		{"spot", e.Spot}, {"control", e.Control}, {"action", e.Action},
	} {
		s := v.s.Light
		if isDark {
			s = v.s.Dark
		}
		fmt.Fprintf(&b, "\t--%s-%s: %s;\n", prefix, v.name, s)
	}
	return b.String()
}

var nameInRGB = regexp.MustCompile(`rgb\(([a-z_]+)`)

// withColors is a shadow with each colour it names in rgb() as its channels, a role of the theme or
// one of the mark's: rgb(accent / 0.4) is rgb(10 111 163 / 0.4) in light. A name neither has panics.
func withColors(shadow string, roles, mark map[string]rgb) string {
	return nameInRGB.ReplaceAllStringFunc(shadow, func(m string) string {
		name := strings.TrimPrefix(m, "rgb(")
		c, ok := roles[name]
		if !ok {
			c, ok = mark[name]
		}
		if !ok {
			panic("palette.toml's elevation names " + m + "), a colour neither a theme nor the mark has")
		}
		return "rgb(" + c.channels()
	})
}

// lightVars is what a theme draws with light, each a background-image under the name a consumer has
// it by: the spot's glow - calm, and -warning and -error, where something waits or failed - its
// grid's hairlines, and the filled button's sheen. They are written whole, and as translucent as they
// are, so that the grid is a light over the glow.
func lightVars(p palette, spotGlow, spotGrid, actionSheen string, dark map[string]rgb, isDark bool) string {
	lights, err := lightsOf(p, dark, isDark)
	if err != nil {
		panic("palette.toml's " + err.Error())
	}
	var b strings.Builder
	for _, g := range []struct {
		name string
		l    light
	}{{spotGlow, lights.calm}, {spotGlow + "-warning", lights.warning}, {spotGlow + "-error", lights.failed}} {
		fmt.Fprintf(&b, "\t--%s: radial-gradient(90%% 160%% at 0%% 0%%, rgb(%s / %g), transparent 62%%), radial-gradient(60%% 120%% at 100%% 100%%, rgb(%s / %g), transparent 70%%);\n",
			g.name, g.l.c.channels(), g.l.at, lights.figures.c.channels(), lights.figures.at)
	}
	return b.String() +
		fmt.Sprintf("\t--%s: rgb(%s / %g);\n", spotGrid, lights.calm.c.channels(), p.Tint.SpotGrid) +
		fmt.Sprintf("\t--%s: linear-gradient(rgb(255 255 255 / %g) 1px, rgb(255 255 255 / %g) 1px, transparent);\n", actionSheen, p.Tint.SheenEdge, p.Tint.Sheen)
}

// avatarRing is the ring around a person's avatar, a box-shadow: 2 px of the surface it is on, then
// 1 px of its first stop.
func avatarRing(p palette, c map[string]rgb) string {
	stops, _, err := p.Avatar.colors()
	if err != nil {
		panic("palette.toml's avatar: " + err.Error())
	}
	return fmt.Sprintf("0 0 0 2px %s, 0 0 0 3px rgb(%s / %g)", c["surface"].hex(), stops[0].channels(), p.Avatar.Ring)
}

// avatarVars is a person's avatar, the same in either theme: its gradient as a background, and
// the colour of the initials on it.
func avatarVars(a avatar, fill, on string) string {
	stops := make([]string, len(a.Stops))
	for i, s := range a.Stops {
		stops[i] = strings.ToUpper(s)
	}
	return fmt.Sprintf("\t--%s: linear-gradient(%ddeg, %s);\n\t--%s: %s;\n", fill, a.Angle, strings.Join(stops, ", "), on, strings.ToUpper(a.Text))
}

// chartVars is the chart's series and statuses as --<prefix>-*, in hex, the same in either theme.
func chartVars(c chart, prefix string) string {
	var b strings.Builder
	for i, s := range c.Series {
		fmt.Fprintf(&b, "\t--%s-series-%d: %s;\n", prefix, i+1, strings.ToUpper(s))
	}
	for _, s := range [][2]string{{"good", c.Good}, {"warning", c.Warning}, {"critical", c.Critical}} {
		fmt.Fprintf(&b, "\t--%s-%s: %s;\n", prefix, s[0], strings.ToUpper(s[1]))
	}
	return b.String()
}

// barVars is a theme's bars, in hex: --<prefix>-bar and -quiet, and each level as --<prefix>-level-*.
func barVars(p palette, prefix string, isDark bool) string {
	set := p.Chart.Light.Bars
	if isDark {
		set = p.Chart.Dark.Bars
	}
	m, err := set.colors()
	if err != nil {
		panic("palette.toml's chart: " + err.Error())
	}
	var b strings.Builder
	fmt.Fprintf(&b, "\t--%s-bar: %s;\n\t--%s-quiet: %s;\n", prefix, m["bar"].hex(), prefix, m["quiet"].hex())
	for _, l := range levels {
		fmt.Fprintf(&b, "\t--%s-level-%s: %s;\n", prefix, l, m[l].hex())
	}
	return b.String()
}

func hexes(c map[string]rgb) map[string]string {
	out := map[string]string{}
	for k, v := range c {
		out[k] = v.hex()
	}
	return out
}

func sortedKeys(m map[string]rgb) []string {
	keys := make([]string, 0, len(m))
	for k := range m {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	return keys
}

// tokensCSS is every role as --spin-<role>: dark on :root and .spin-dark, light under
// data-theme="light", and the type, layout and motion tokens beside them.
func tokensCSS(p palette, dark, light map[string]rgb) string {
	var b strings.Builder
	b.WriteString(header)
	block := func(sel string, c map[string]rgb, isDark bool) {
		fmt.Fprintf(&b, "%s {\n", sel)
		for _, k := range sortedKeys(c) {
			fmt.Fprintf(&b, "\t--spin-%s: %s;\n", strings.ReplaceAll(k, "_", "-"), c[k].hex())
		}
		st := controlStates(p, c, isDark)
		for _, v := range [][2]string{
			{"accent-fill-hover", st.accentHover.hex()}, {"accent-fill-active", st.accentActive.hex()},
			{"destructive-hover", st.destructiveHover.hex()}, {"destructive-active", st.destructiveActive.hex()},
			{"on-destructive", rgb{1, 1, 1}.hex()},
			{"control", st.control.hex()}, {"control-hover", st.controlHover.hex()},
			{"control-border", st.outline.hex()},
			{"field", st.field.hex()}, {"field-disabled", st.fieldDisabled.hex()},
			{"row-hover", st.row.hex()}, {"row-action-hover", st.rowAction.hex()},
			{"menu-hover", st.line.hex()},
			// Selected, and where you are: the accent at tint.selected over the surface a row, a
			// card and the navigation sit on.
			{"selected", selectedTint(p, c).hex()},
			// What a confirmation that takes something away stands on.
			{"confirm-danger", confirmDanger(p, c, isDark).hex()},
			// A state on the spot is dark's in either theme, since the spot is a dark plane in both,
			// and so is its accent, its eyebrow.
			{"spot-success", dark["success"].hex()}, {"spot-warning", dark["warning"].hex()}, {"spot-error", dark["error"].hex()},
			{"spot-accent", dark["accent_text"].hex()},
			// A key hint's edge on a filled button.
			{"kbd-fill-border", kbdOnFill(p, c).hex()},
			// A machine's last hour: its own cores' dashes and the line of what it used.
			{"usage-own", c["muted"].hex()}, {"usage-line", c["success"].hex()},
		} {
			fmt.Fprintf(&b, "\t--spin-%s: %s;\n", v[0], v[1])
		}
		b.WriteString(shadowVars(p, "spin-shadow", isDark))
		b.WriteString(lightVars(p, "spin-spot-glow", "spin-spot-grid", "spin-action-sheen", dark, isDark))
		fmt.Fprintf(&b, "\t--spin-avatar-ring: %s;\n", avatarRing(p, c))
		// A state's badge and chip: its colour at tint.badge over whatever is under it.
		for _, k := range []string{"success", "warning", "error", "accent-text", "muted"} {
			fmt.Fprintf(&b, "\t--spin-%s-badge: color-mix(in srgb, var(--spin-%s) %g%%, transparent);\n", k, k, p.Tint.Badge*100)
		}
		// What a machine was lent, and the area of what it used, over whatever its row is.
		fmt.Fprintf(&b, "\t--spin-usage-lent: color-mix(in srgb, var(--spin-accent) %g%%, transparent);\n", p.Chart.Usage.Lent*100)
		fmt.Fprintf(&b, "\t--spin-usage-used: color-mix(in srgb, var(--spin-success) %g%%, transparent);\n", p.Chart.Usage.Used*100)
		fmt.Fprintf(&b, "\t--spin-accent-hover: %s;\n", c["accent"].over(c["page"], p.Tint.Hover).hex())
		fmt.Fprintf(&b, "\t--spin-accent-selected: %s;\n", c["accent"].over(c["page"], p.Tint.Selected).hex())
		b.WriteString(barVars(p, "spin-chart", isDark))
		b.WriteString("}\n")
	}
	// .spin-dark is a part that is dark in either theme - a terminal, a drawing on the navy - and
	// takes the dark roles in place of the page's.
	block(":root, .spin-dark", dark, true)
	block(":root[data-theme='light']", light, false)
	b.WriteString(":root {\n")
	names := make([]string, 0, len(p.Brand))
	for k := range p.Brand {
		names = append(names, k)
	}
	sort.Strings(names)
	for _, k := range names {
		fmt.Fprintf(&b, "\t--spin-brand-%s: %s;\n", k, strings.ToUpper(p.Brand[k]))
	}
	b.WriteString(terminalVars(p, "spin-terminal"))
	b.WriteString(chartVars(p.Chart, "spin-chart"))
	b.WriteString(avatarVars(p.Avatar, "spin-avatar", "spin-on-avatar"))
	fmt.Fprintf(&b, "\t--spin-wordmark: %q;\n", p.Type.Wordmark)
	fmt.Fprintf(&b, "\t--spin-font-sans: '%s', %s;\n", p.Type.Sans, p.Type.FallbackSans)
	fmt.Fprintf(&b, "\t--spin-font-mono: '%s', %s;\n", p.Type.Mono, p.Type.FallbackMono)
	fmt.Fprintf(&b, "\t--spin-text-reading: %s;\n\t--spin-text-dense: %s;\n", rem(p.Type.ReadingSize), rem(p.Type.DenseSize))
	fmt.Fprintf(&b, "\t--spin-line-height: %g;\n", p.Type.LineHeight)
	b.WriteString(weightVars(p))
	fmt.Fprintf(&b, "\t--spin-heading-weight: %d;\n\t--spin-heading-tracking: %gem;\n", p.Type.HeadingWeight, p.Type.HeadingTracking)
	fmt.Fprintf(&b, "\t--spin-font-heading: var(--spin-font-%s);\n", p.Type.Heading)
	fmt.Fprintf(&b, "\t--spin-font-display: var(--spin-font-%s);\n\t--spin-display-tracking: %gem;\n", p.Type.Display, p.Type.DisplayTracking)
	fmt.Fprintf(&b, "\t--spin-numeric: %s;\n", p.Type.Numeric)
	for _, k := range []string{"display", "h1", "h2", "h3", "h4"} {
		fmt.Fprintf(&b, "\t--spin-text-%s: %s;\n", k, fluid(p, k))
	}
	b.WriteString(rootVar(p))
	b.WriteString(rankVars(p))
	fmt.Fprintf(&b, "\t--spin-measure: %dch;\n\t--spin-sidebar: %drem;\n", p.Layout.Measure, p.Layout.Sidebar)
	b.WriteString(appSizeVars(p))
	b.WriteString(radiusVars(p))
	fmt.Fprintf(&b, "\t--spin-radius-lg: %dpx;\n", p.Layout.RadiusLg)
	fmt.Fprintf(&b, "\t--spin-target: %dpx;\n\t--spin-target-touch: %dpx;\n", p.Layout.Target, p.Layout.TargetTouch)
	b.WriteString(controlVars(p))
	b.WriteString(spaceVars(p))
	b.WriteString(motionVars(p))
	b.WriteString("}\n")
	b.WriteString(densityBlocks(p))
	b.WriteString(reducedMotion(p))
	return b.String()
}

// starlightCSS is the palette in Starlight's own variables, for the website: Starlight draws
// body text in gray-2, headings in white, the sidebar on gray-6, the page on black, and the
// current page's link in accent-high on accent-low.
func starlightCSS(p palette, dark, light map[string]rgb) string {
	var b strings.Builder
	b.WriteString(header)
	white := rgb{1, 1, 1}
	black := rgb{0, 0, 0}
	block := func(sel string, c map[string]rgb, isDark bool) {
		// Dark's sidebar, header and inline code are gray-6, which is the surface; light's
		// sidebar is gray-6 too, a step under its header (gray-7).
		sidebar := c["surface"]
		if !isDark {
			sidebar = c["raised"]
		}
		// A doc's ground and the step off it: the page and the surface in dark. In light the two
		// trade places, since light's page is the console's grey under its white panels, and a doc
		// has no panels: it keeps a white ground and a grey header.
		ground, step := c["page"], c["surface"]
		if !isDark {
			ground, step = c["surface"], c["page"]
		}
		strong := white.over(c["text"], 0.6)
		if !isDark {
			strong = black.over(c["text"], 0.4)
		}
		vars := [][2]string{
			{"accent-low", c["accent"].over(ground, p.Tint.Selected).hex()},
			{"accent", c["accent"].hex()},
			{"accent-high", c["accent_text"].over(c["text"], 0.5).hex()},
			{"white", strong.hex()},
			{"gray-1", c["text"].over(strong, 0.5).hex()},
			{"gray-2", c["text"].hex()},
			{"gray-3", c["muted"].hex()},
			{"gray-4", c["border_strong"].hex()},
			{"gray-5", c["border"].hex()},
			{"gray-6", sidebar.hex()},
			// What Starlight rules a page's content with - a table's rows, a section's top, a
			// rule: lines on the page, which is the hairline's one ground. Its own choice is
			// gray-5 in dark, the border, and gray-6 in light, a surface nothing holds as a line.
			{"hairline-light", c["hairline"].hex()},
			{"black", ground.hex()},
			{"banner-bg", c["accent"].over(step, 0.22).hex()},
			{"banner-text", c["text"].hex()},
		}
		if !isDark {
			// Light's header is gray-7, and its sidebar and its hairlines gray-6: the sidebar a
			// step under the header, and a hairline that shows on white.
			vars = append(vars, [2]string{"gray-7", step.hex()})
			// Starlight draws light's links in the accent, a fill's colour that reads under 4.5:1
			// on raised: a link takes accent_text, as it does everywhere else.
			vars = append(vars, [2]string{"text-accent", c["accent_text"].hex()})
		}
		fmt.Fprintf(&b, "%s {\n", sel)
		for _, v := range vars {
			fmt.Fprintf(&b, "\t--sl-color-%s: %s;\n", v[0], v[1])
		}
		b.WriteString("}\n")
	}
	block(":root", dark, true)
	block(":root[data-theme='light']", light, false)
	fmt.Fprintf(&b, ":root {\n\t--sl-font: '%s', %s;\n\t--sl-font-mono: '%s', %s;\n}\n",
		p.Type.Sans, p.Type.FallbackSans, p.Type.Mono, p.Type.FallbackMono)
	// The headings' sizes, fluid from a phone's width to a desktop's: Starlight's own scale is a
	// step for each breakpoint, and between them a heading jumped.
	b.WriteString(":root {\n")
	for _, h := range [][2]string{{"h1", "h1"}, {"h2", "h2"}, {"h3", "h3"}, {"h4", "h4"}} {
		fmt.Fprintf(&b, "\t--sl-text-%s: %s;\n", h[0], fluid(p, h[1]))
	}
	// The docs' sidebar, in Starlight's own variable: its default is a width nobody here chose.
	fmt.Fprintf(&b, "\t--sl-sidebar-width: %drem;\n", p.Layout.Sidebar)
	b.WriteString("}\n")
	return b.String()
}

// dashboardCSS is the palette in the dashboard's variables (shadcn's, as Tailwind's theme reads
// them in dashboard/src/styles/globals.css): HSL triplets, light on :root and dark under .dark.
func dashboardCSS(p palette, dark, light map[string]rgb) string {
	var b strings.Builder
	b.WriteString(header)
	block := func(sel string, c map[string]rgb, isDark bool) {
		// A panel's plane, the surface in either theme: a section's rows sit on it, a step off
		// the page.
		card := c["surface"]
		// The label on a fill: white, or the theme's darkest ink - the dark page, the light text -
		// whichever reads on it.
		ink := c["text"]
		if isDark {
			ink = c["page"]
		}
		on := func(fill rgb) rgb {
			if contrast(ink, fill) >= contrast(rgb{1, 1, 1}, fill) {
				return ink
			}
			return rgb{1, 1, 1}
		}
		// Hover and the navigation's selection are neutral: the accent is the primary action's
		// and the focus ring's alone. Raised in both themes: light's surface was a step off white
		// that a selected item in the sidebar did not show.
		neutral := c["raised"]
		st := controlStates(p, c, isDark)
		lent, used := usageBands(p, c)
		// muted is raised in both themes: it is the dashboard's selected navigation, and on light's
		// surface the current page all but vanished (the dashboard's round 1). A secondary
		// button's fill is controlStates'.
		vars := [][2]string{
			{"background", hsl(c["page"])}, {"foreground", hsl(c["text"])},
			{"card", hsl(card)}, {"card-foreground", hsl(c["text"])},
			// A menu's or a dialog's plane: overlay, the lightest step in dark, so that its own
			// lightness lifts it as well as its shadow; white in light.
			{"popover", hsl(c["overlay"])}, {"popover-foreground", hsl(c["text"])},
			{"muted", hsl(c["raised"])}, {"muted-foreground", hsl(c["muted"])},
			// A panel's header: the surface, a step off the page in either theme, so a thing's name
			// and its action read as one band without a second border saying so.
			{"surface", hsl(c["surface"])},
			{"border", hsl(c["border"])}, {"input", hsl(c["border_strong"])}, {"ring", hsl(c["accent_text"])},
			// shadcn has one variable for an input's edge and an outline button's, --input. Here
			// they are two: --input is the 3:1 edge, and a button's outline is this.
			{"control-border", hsl(st.outline)},
			// What is typed into, under --input's edge, and one that cannot be, under --control-border's.
			{"field", hsl(st.field)}, {"field-disabled", hsl(st.fieldDisabled)},
			{"hairline", hsl(c["hairline"])},
			{"row-hover", hsl(st.row)}, {"row-action-hover", hsl(st.rowAction)},
			// A menu's line under the pointer, over --popover.
			{"menu-hover", hsl(st.line)},
			// Selected, and where you are: the accent at tint.selected over the card a row sits in,
			// which is also a card's and the navigation's ground. The accent beside it says selected
			// (--primary: a row's leading edge, a card's edge); every word keeps its colour on it.
			{"selected", hsl(selectedTint(p, c))},
			// What a confirmation that takes something away stands on, under an edge in --destructive;
			// one that takes nothing stands on --selected, under --primary.
			{"confirm-danger", hsl(confirmDanger(p, c, isDark))},
			// A page's verdict on the spot, a dark plane in either theme: its words, its edge and
			// rules, a state on it and its accent, the eyebrow, which are dark's.
			{"spot", hsl(c["spot"])}, {"spot-foreground", hsl(c["spot_text"])},
			{"spot-muted", hsl(c["spot_muted"])}, {"spot-border", hsl(c["spot_border"])},
			{"spot-success", hsl(dark["success"])}, {"spot-warning", hsl(dark["warning"])}, {"spot-error", hsl(dark["error"])},
			{"spot-accent", hsl(dark["accent_text"])},
			// A key hint's edge on a filled button; on a surface it is --border.
			{"kbd-fill-border", hsl(kbdOnFill(p, c))},
			// A machine's last hour over the card its row is on: its own cores' dashes, the band of
			// what it is lent, the area of what it used and its line.
			{"usage-own", hsl(c["muted"])}, {"usage-lent", hsl(lent)}, {"usage-used", hsl(used)}, {"usage-line", hsl(c["success"])},
			{"primary", hsl(c["accent"])}, {"primary-foreground", hsl(c["on_accent"])},
			// The accent as a line - a link, an action written as words, the focus ring above:
			// accent_text, held at 4.5:1 on every surface. The accent itself is a fill: light's
			// reads under 4.5:1 on raised and on its own selected tint as text (text-primary).
			{"link", hsl(c["accent_text"])},
			{"primary-hover", hsl(st.accentHover)}, {"primary-active", hsl(st.accentActive)},
			{"destructive-hover", hsl(st.destructiveHover)}, {"destructive-active", hsl(st.destructiveActive)},
			{"secondary-hover", hsl(st.controlHover)},
			{"secondary", hsl(st.control)}, {"secondary-foreground", hsl(c["text"])},
			{"accent", hsl(neutral)}, {"accent-foreground", hsl(c["text"])},
			{"destructive", hsl(c["destructive"])}, {"destructive-foreground", hsl(on(c["destructive"]))},
			{"error", hsl(c["error"])}, {"label", hsl(c["label"])},
			// A badge's and a chip's fill: the state at tint.badge over the card it sits on; at
			// rest, muted's. On a row selected or under the pointer it is the state itself at
			// --badge-alpha, over what the row is.
			{"success-subtle", hsl(c["success"].over(card, p.Tint.Badge))},
			{"warning-subtle", hsl(c["warning"].over(card, p.Tint.Badge))},
			{"error-subtle", hsl(c["error"].over(card, p.Tint.Badge))},
			{"muted-subtle", hsl(c["muted"].over(card, p.Tint.Badge))},
			{"success", hsl(c["success"])}, {"success-foreground", hsl(on(c["success"]))},
			{"warning", hsl(c["warning"])}, {"warning-foreground", hsl(on(c["warning"]))},
			// A waiting meter's fill, which ends in 2 px of --warning.
			{"warning-fill", hsl(c["warning_fill"])},
		}
		fmt.Fprintf(&b, "%s {\n", sel)
		for _, v := range vars {
			fmt.Fprintf(&b, "\t--%s: %s;\n", v[0], v[1])
		}
		b.WriteString(shadowVars(p, "shadow", isDark))
		b.WriteString(lightVars(p, "spot-glow", "spot-grid", "action-sheen", dark, isDark))
		fmt.Fprintf(&b, "\t--avatar-ring: %s;\n", avatarRing(p, c))
		fmt.Fprintf(&b, "\t--badge-alpha: %g%%;\n", p.Tint.Badge*100)
		b.WriteString(barVars(p, "chart", isDark))
		b.WriteString("}\n")
	}
	block(":root", light, false)
	block(".dark", dark, true)

	// What does not change with the theme. Its theme (dashboard/src/styles/globals.css) maps
	// Tailwind's names onto these. --radius is shadcn's, a card's corner; a control's and what sits
	// in one are their own (layout's corners by what they hold).
	b.WriteString(":root {\n")
	b.WriteString(avatarVars(p.Avatar, "avatar", "avatar-foreground"))
	b.WriteString(chartVars(p.Chart, "chart"))
	fmt.Fprintf(&b, "\t--radius: %dpx;\n", p.Layout.Radius)
	b.WriteString(radiusVars(p))
	b.WriteString(controlVars(p))
	b.WriteString(appSizeVars(p))
	// The dim behind a dialog: the dark page, in either theme, at the palette's scrim - a neutral
	// dim, not the mark's navy, which tinted everything behind a dialog blue.
	dim := dark["page"]
	b255 := func(v float64) int { return int(math.Round(v * 255)) }
	fmt.Fprintf(&b, "\t--scrim: rgb(%d %d %d / %g);\n", b255(dim.r), b255(dim.g), b255(dim.b), p.Tint.Scrim)
	// A terminal, black in either theme: hex, since xterm reads them off the page for its canvas.
	b.WriteString(terminalVars(p, "terminal"))
	// The word the sidebar writes beside the mark: the app's catalog audit holds its text to this.
	fmt.Fprintf(&b, "\t--spin-wordmark: %q;\n", p.Type.Wordmark)
	fmt.Fprintf(&b, "\t--spin-font-sans: '%s', %s;\n\t--spin-font-mono: '%s', %s;\n", p.Type.Sans, p.Type.FallbackSans, p.Type.Mono, p.Type.FallbackMono)
	for _, k := range []string{"2xs", "xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl"} {
		step, ok := p.Type.DenseScale[k]
		if !ok {
			panic("palette.toml's dense_scale has no " + k)
		}
		fmt.Fprintf(&b, "\t--spin-text-%s: %s;\n\t--spin-text-%s-lh: %s;\n", k, rem(step[0]), k, rem(step[1]))
	}
	b.WriteString(weightVars(p))
	b.WriteString(rootVar(p))
	// A page's ranks, which the dashboard's theme maps onto its own names.
	b.WriteString(rankVars(p))
	fmt.Fprintf(&b, "\t--spin-heading-tracking: %gem;\n", p.Type.HeadingTracking)
	fmt.Fprintf(&b, "\t--spin-numeric: %s;\n", p.Type.Numeric)
	b.WriteString(motionVars(p))
	b.WriteString(spaceVars(p))
	b.WriteString("}\n")
	b.WriteString(densityBlocks(p))
	b.WriteString(reducedMotion(p))
	return b.String()
}

// t3codeCSS is the palette in the agent client's variables: the T3 Code fork the dashboard frames
// (spin-stack/t3code, apps/web/src/index.css), which draws the conversation and the composer. The
// fork derives most of what it draws from a few dozen roots - a contrast-adjusted copy of every
// text colour and line, its toolbar, its dark sidebar, each Tailwind colour utility - so these are
// the roots, and its own derivations follow them. testdata/t3code.vars is the fork's names at the
// commit this was written against, and the tests hold every name here to it.
//
// Each selector outranks the fork's by one element, so the file rules wherever the fork's build
// puts it: html:root over the fork's :root, and html.dark:root over its :root:is(.dark, .dark *),
// which is how the fork says dark (a class on the root element). A theme picked in the client's
// own settings (html[data-theme-id]) is not outranked: it replaces these roots with a palette of
// its own, and the fork keeps the client on light and dark.
func t3codeCSS(p palette, dark, light, term map[string]rgb) string {
	var b strings.Builder
	b.WriteString(header)
	block := func(sel string, c map[string]rgb, isDark bool) {
		// The dashboard's card, the surface in either theme. It is the composer's ground, which
		// the fork takes from --card in light and --surface-raised in dark.
		card := c["surface"]
		st := controlStates(p, c, isDark)
		// A state's tint under its own text, as tokens.css writes a badge. The fork's are 8% in
		// light and 16% in dark, and the state's text is held on tint.badge alone.
		tint := func(state string) string {
			return fmt.Sprintf("color-mix(in srgb, var(--%s) %g%%, transparent)", state, p.Tint.Badge*100)
		}
		vars := [][2]string{
			{"background", c["page"].hex()}, {"foreground", c["text"].hex()},
			{"card", card.hex()}, {"card-foreground", c["text"].hex()},
			{"surface-raised", card.hex()},
			{"popover", c["overlay"].hex()}, {"popover-foreground", c["text"].hex()},
			{"primary", c["accent"].hex()}, {"primary-foreground", c["on_accent"].hex()},
			// As the dashboard has them: a secondary button's fill is controlStates', and what is
			// hovered or quiet is raised, neutral, in both themes.
			{"secondary", st.control.hex()}, {"secondary-foreground", c["text"].hex()},
			{"muted", c["raised"].hex()}, {"muted-foreground", c["muted"].hex()},
			{"accent", c["raised"].hex()}, {"accent-foreground", c["text"].hex()},
			// A person's turn in the conversation: a plane two steps off the page, so that it
			// stands off the page and off the composer.
			{"message-surface", c["raised"].hex()},
			// The send button under the pointer. The fork's is the action at 90% over the page,
			// lighter in dark and darker in light, which is what controls.go replaced.
			{"message-action-hover", st.accentHover.hex()},
			// The fork has one variable for a line, --border, and no second for a separator on the
			// page, so the hairline has no place here. And one for an input's edge and a button's
			// outline, --input, which in dark it also lays over a surface at 32% as a button's and a
			// code block's fill. It is the border: the conversation's controls are buttons, whose
			// outline [controls] gives the border, and the composer draws its own edge. At
			// border_strong every outline was the heaviest line of the conversation and every fill
			// a step above overlay.
			{"border", c["border"].hex()}, {"input", c["border"].hex()},
			{"ring", c["accent_text"].hex()},
			// A failed step and a destructive action are one colour in the fork: --destructive is
			// --error, and nearly all of its uses are words. So it is error, the state, which is
			// held as text; the palette's destructive, a fill under a white label, has no place.
			{"error", c["error"].hex()}, {"error-foreground", c["error"].hex()},
			{"tool-error-icon", c["error"].hex()}, {"error-surface", tint("error")},
			{"warning", c["warning"].hex()}, {"warning-foreground", c["warning"].hex()},
			{"warning-surface", tint("warning")},
			{"success", c["success"].hex()}, {"success-foreground", c["success"].hex()},
			// The fork's blue: a link in a message (--info-foreground), a notice, an update. The
			// accent as a line, accent_text; the accent is a fill's colour.
			{"info", c["accent_text"].hex()}, {"info-foreground", c["accent_text"].hex()},
			{"update-foreground", c["accent_text"].hex()},
			{"app-scrollbar-thumb", c["border"].hex()}, {"app-scrollbar-thumb-hover", c["border_strong"].hex()},
		}
		if isDark {
			// A terminal is black in either theme, and here only in dark: the fork picks the
			// sixteen colours a program asks for by the theme, in its own code, and light's are
			// drawn for a white ground.
			for _, k := range terminalRoles {
				name := "terminal-" + k
				if k == "selection" {
					name += "-background"
				}
				vars = append(vars, [2]string{name, term[k].hex()})
			}
		}
		fmt.Fprintf(&b, "%s {\n", sel)
		for _, v := range vars {
			fmt.Fprintf(&b, "\t--%s: %s;\n", v[0], v[1])
		}
		b.WriteString("}\n")
	}
	block("html:root", light, false)
	block("html.dark:root", dark, true)

	// The client's thread list, which stands beside the dashboard's navigation and is drawn as it
	// is: on the surface, its rows with the navigation's two states, what is under the pointer and
	// the selected tint. The fork writes the list's colours on the list's own element, each general
	// name again beside the --sidebar ones, so what the roots say never reaches it and this rule
	// says both. A row it selects and the thread that is open are two names there and one state here.
	list := func(sel string, c map[string]rgb, isDark bool) {
		st := controlStates(p, c, isDark)
		here := selectedTint(p, c).hex()
		vars := [][2]string{
			{"background", c["page"].hex()}, {"foreground", c["text"].hex()},
			{"card", c["surface"].hex()}, {"card-foreground", c["text"].hex()},
			{"accent", c["raised"].hex()}, {"accent-foreground", c["text"].hex()},
			{"muted", c["raised"].hex()}, {"muted-foreground", c["muted"].hex()},
			{"border", c["border"].hex()}, {"input", c["border"].hex()},
			{"sidebar", c["surface"].hex()}, {"sidebar-foreground", c["text"].hex()},
			{"sidebar-muted-foreground", c["muted"].hex()},
			{"sidebar-control-surface", c["raised"].hex()},
			{"sidebar-row-hover", st.row.hex()},
			{"sidebar-row-active", here}, {"sidebar-row-selected", here},
			{"sidebar-border", c["border"].hex()}, {"sidebar-stage-fade", c["surface"].hex()},
			{"secondary-label", c["muted"].hex()},
		}
		fmt.Fprintf(&b, "%s {\n", sel)
		for _, v := range vars {
			fmt.Fprintf(&b, "\t--%s: %s;\n", v[0], v[1])
		}
		b.WriteString("}\n")
	}
	list("html [data-app-sidebar]", light, false)
	list("html.dark [data-app-sidebar]", dark, true)

	// What does not change with the theme. The client is a part of the dashboard, so its corners are
	// the dashboard's: --radius what holds things, as the dashboard's --radius is, and
	// --control-radius what is pressed or typed into. The fork adds 4, 8 and 12 px to --radius for
	// its larger corners, in its own theme, and those stay that much rounder.
	b.WriteString("html:root {\n")
	fmt.Fprintf(&b, "\t--radius: %dpx;\n\t--control-radius: %dpx;\n", p.Layout.Radius, p.Layout.RadiusSm)
	fmt.Fprintf(&b, "\t--font-sans: '%s', %s;\n\t--font-mono: '%s', %s;\n", p.Type.Sans, p.Type.FallbackSans, p.Type.Mono, p.Type.FallbackMono)
	// A diff's counts, which the fork writes in Tailwind's green and red. By name and under the
	// themes' rank, so that the fork's blue and orange scheme (:root[data-diff-color-scheme])
	// still replaces them.
	b.WriteString("\t--diff-addition-foreground: var(--success-foreground);\n\t--diff-deletion-foreground: var(--error-foreground);\n")
	// The fork lays a noise over its page. The dashboard's page is the colour alone, and the
	// frame's ground has to be the page around it.
	b.WriteString("\t--surface-grain: none;\n")
	b.WriteString("}\n")
	return b.String()
}

// faceFile is the file fonts/ holds for a face at a weight: the latin subset, named as @fontsource
// names it ("Geist Mono" at 500 is geist-mono-latin-500-normal.woff2).
func faceFile(face string, weight int) string {
	return fmt.Sprintf("%s-latin-%d-normal.woff2", strings.ReplaceAll(strings.ToLower(face), " ", "-"), weight)
}

// weights is the weights fonts/ ships each face at: the three a weight says (type.weight_*).
func weights(p palette) []int {
	return []int{p.Type.WeightRegular, p.Type.WeightMedium, p.Type.WeightStrong}
}

// fontsCSS is the palette's two faces at each weight they are shipped at, as @font-face rules for
// this repository's pages, which link it and declare no face of their own: the six pages that each
// wrote these rules by hand were six places a face could change in one and not the others. A
// consumer installs the same files from @fontsource, which declares them for it.
func fontsCSS(p palette) string {
	var b strings.Builder
	b.WriteString(header)
	for _, face := range []string{p.Type.Sans, p.Type.Mono} {
		for _, w := range weights(p) {
			fmt.Fprintf(&b, "@font-face { font-family: '%s'; src: url(../fonts/%s) format('woff2'); font-weight: %d; font-style: normal; }\n", face, faceFile(face, w), w)
		}
	}
	return b.String()
}

// appSizeVars is the app's sizes that do not change with its density: the navigation's width, the
// bar over a page, how wide a page, a panel, a card, the rail beside a page's sections, a fact's
// label and a search field may be, the spot's grid and signal, a state's mark and a machine's last
// hour. A size a consumer has no variable for is one it writes itself, and then it
// drifts.
func appSizeVars(p palette) string {
	var b strings.Builder
	for _, v := range []struct {
		name string
		px   int
	}{
		{"sidebar-app", p.Layout.SidebarApp}, {"bar", p.Layout.Bar},
		// How wide a page may grow: the dashboard's page-width.ts reads it.
		{"width-page", p.Layout.WidthPage},
		// The least a panel or a card is as they tile across the column.
		{"width-panel-min", p.Layout.WidthPanelMin}, {"width-card-min", p.Layout.WidthCardMin},
		{"width-aside", p.Layout.WidthAside},
		{"width-key", p.Layout.WidthKey}, {"width-search", p.Layout.WidthSearch},
		// The spot: its grid, its signal's segments and the least width of a figure beside it.
		{"spot-grid-size", p.Layout.SpotGrid},
		{"signal-width", p.Layout.Signal[0]}, {"signal-height", p.Layout.Signal[1]}, {"width-figure", p.Layout.WidthFigure},
		// A state's mark, and a machine's last hour in its row.
		{"mark", p.Layout.Mark}, {"usage-width", p.Chart.Usage.Width}, {"usage-height", p.Chart.Usage.Height},
	} {
		fmt.Fprintf(&b, "\t--spin-%s: %s;\n", v.name, rem(v.px))
	}
	return b.String()
}

// controlVars is a control's geometry ([controls]): its three heights, its icon, the gap from its
// icon to its word, and a key hint's cap.
func controlVars(p palette) string {
	return fmt.Sprintf("\t--spin-control-sm: %s;\n\t--spin-control-md: %s;\n\t--spin-control-lg: %s;\n"+
		"\t--spin-control-icon: %s;\n\t--spin-control-gap: %s;\n\t--spin-kbd: %s;\n",
		rem(p.Controls.Sm), rem(p.Controls.Md), rem(p.Controls.Lg), rem(p.Controls.Icon), rem(p.Controls.Gap), rem(p.Controls.Kbd))
}

// rem is a size of palette.toml, which is in px where the root is 16, as every output writes one:
// type, a space, a control and a width are as large as the root says, so that a wide window and a
// person's own text size grow all of them together and a page keeps its proportions. A hairline, a
// corner, a shadow and the least a pointer's target is stay in px.
func rem(px int) string { return fmt.Sprintf("%grem", float64(px)/16) }

// rootVar is the root's size ([layout].root): 100%, which is a person's own text size, up to the
// first width; as many times that as the window is wider, until the second; and no larger after it.
// In between it is a share of the window and of nothing else, so that zooming in, which makes the
// window narrower by as much as it makes a pixel larger, never draws a letter smaller.
func rootVar(p palette) string {
	from, to := p.Layout.Root[0], p.Layout.Root[1]
	if from < p.Layout.Desktop || to <= from {
		panic(fmt.Sprintf("palette.toml's layout.root is %v: two widths over a desktop's, the second the wider", p.Layout.Root))
	}
	return fmt.Sprintf("\t--spin-root: clamp(100%%, %gvw, %g%%);\n", 16*100/float64(from), 100*float64(to)/float64(from))
}

// radiusVars is the dashboard's corners by what they hold: what sits in a control, what is pressed
// or typed into, and what holds things.
func radiusVars(p palette) string {
	return fmt.Sprintf("\t--spin-radius-xs: %dpx;\n\t--spin-radius-sm: %dpx;\n\t--spin-radius: %dpx;\n",
		p.Layout.RadiusXs, p.Layout.RadiusSm, p.Layout.Radius)
}

// spaceVars is the steps a component's parts are spaced by ([layout.space]) as --spin-space-<step>.
// A step palette.toml leaves out, or one it adds that nothing writes, panics.
func spaceVars(p palette) string {
	if len(p.Layout.Space) != len(spaceSteps) {
		panic(fmt.Sprintf("palette.toml's layout.space has %d steps, and the outputs write %v", len(p.Layout.Space), spaceSteps))
	}
	var b strings.Builder
	for _, k := range spaceSteps {
		v, ok := p.Layout.Space[k]
		if !ok {
			panic("palette.toml's layout.space has no " + k)
		}
		fmt.Fprintf(&b, "\t--spin-space-%s: %s;\n", k, rem(v))
	}
	return b.String()
}

// densityBlocks is each density's sizes as --spin-<size>: comfortable on the root and under
// [data-density='comfortable'], compact under [data-density='compact'], which comes after it and so
// wins where both match. A density that leaves a size out, or sets one nothing writes, panics.
func densityBlocks(p palette) string {
	if len(p.Layout.Density) != len(densities) {
		panic(fmt.Sprintf("palette.toml's layout.density has %d densities, and the outputs write %v", len(p.Layout.Density), densities))
	}
	var b strings.Builder
	for i, name := range densities {
		sizes, ok := p.Layout.Density[name]
		if !ok {
			panic("palette.toml's layout.density has no " + name)
		}
		if len(sizes) != len(densitySizes) {
			panic(fmt.Sprintf("palette.toml's layout.density.%s sets %d sizes, and the outputs write %v", name, len(sizes), densitySizes))
		}
		sel := fmt.Sprintf("[data-density='%s']", name)
		if i == 0 {
			sel = ":root, " + sel
		}
		fmt.Fprintf(&b, "%s {\n", sel)
		for _, k := range densitySizes {
			v, ok := sizes[k]
			if !ok {
				panic("palette.toml's layout.density." + name + " has no " + k)
			}
			fmt.Fprintf(&b, "\t--spin-%s: %s;\n", strings.ReplaceAll(k, "_", "-"), rem(v))
		}
		b.WriteString("}\n")
	}
	return b.String()
}

// motionVar is one of [motion]'s tokens: its value, and its value when the reader asked for reduced
// motion, which is every movement at its end state at once. A token with no still value, the ease,
// means nothing once nothing takes time.
type motionVar struct{ name, value, still string }

// motion is [motion] as variables. One movement that runs for 5 s or longer panics: WCAG 2.2.2 asks
// a way to stop it, and nothing here has one.
func motion(p palette) []motionVar {
	ms := func(n int) string { return fmt.Sprintf("%dms", n) }
	vars := []motionVar{
		{"duration-fast", ms(p.Motion.Fast), "0ms"},
		{"duration", ms(p.Motion.Base), "0ms"},
		{"duration-slow", ms(p.Motion.Slow), "0ms"},
		{"duration-draw", ms(p.Motion.Draw), "0ms"},
		{"ease", p.Motion.Ease, ""},
	}
	blink := p.Motion.Blink
	if blink.Period <= 0 || blink.Times <= 0 || blink.Period*blink.Times >= 5000 {
		panic(fmt.Sprintf("palette.toml's motion.blink runs %d times of %d ms: what moves on its own stops within 5 s", blink.Times, blink.Period))
	}
	vars = append(vars, motionVar{"blink", ms(blink.Period), ""}, motionVar{"blink-times", fmt.Sprint(blink.Times), "0"})
	return vars
}

func motionVars(p palette) string {
	var b strings.Builder
	for _, v := range motion(p) {
		fmt.Fprintf(&b, "\t--spin-%s: %s;\n", v.name, v.value)
	}
	return b.String()
}

// reducedMotion is what a reader who asked for reduced motion gets: every duration nothing and
// nothing repeated, so a consumer that times its movement by these tokens holds the rule without a
// line of its own. A spinner timed by its own clock keeps turning: it says work is under way.
func reducedMotion(p palette) string {
	var b strings.Builder
	b.WriteString("@media (prefers-reduced-motion: reduce) {\n\t:root {\n")
	for _, v := range motion(p) {
		if v.still != "" {
			fmt.Fprintf(&b, "\t\t--spin-%s: %s;\n", v.name, v.still)
		}
	}
	b.WriteString("\t}\n}\n")
	return b.String()
}

// rankVars is a dashboard page's ranks of type ([type].rank) as --spin-rank-<rank>-<property>, the
// six a rank is set by, so that a consumer sets a rank whole and writes no size, weight or tracking
// of its own. A rank palette.toml writes wrong panics, as a missing step of the scale does.
func rankVars(p palette) string {
	for name := range p.Type.Rank {
		if !slices.Contains(ranks, name) {
			panic("palette.toml's type.rank." + name + " is a rank nothing writes")
		}
	}
	var b strings.Builder
	for _, name := range ranks {
		r, ok := p.Type.Rank[name]
		if !ok {
			panic("palette.toml's type.rank has no " + name)
		}
		var size, lh string
		switch {
		case r.Step != "" && r.Fluid == "" && r.Leading == 0:
			s, ok := p.Type.DenseScale[r.Step]
			if !ok {
				panic("palette.toml's type.rank." + name + " is on " + r.Step + ", which dense_scale has not")
			}
			size, lh = rem(s[0]), rem(s[1])
		case r.Fluid != "" && r.Step == "" && r.Leading > 0:
			size, lh = fluid(p, r.Fluid), fmt.Sprintf("%g", r.Leading)
		default:
			panic("palette.toml's type.rank." + name + " is a step of the scale, or a fluid heading with its leading: one of the two")
		}
		if r.Face != "sans" && r.Face != "mono" {
			panic("palette.toml's type.rank." + name + " is in " + r.Face + ", neither sans nor mono")
		}
		if r.Weight != p.Type.WeightRegular && r.Weight != p.Type.WeightMedium && r.Weight != p.Type.WeightStrong {
			panic(fmt.Sprintf("palette.toml's type.rank.%s is at %d, a weight fonts/ does not ship", name, r.Weight))
		}
		textCase := "none"
		if r.Upper {
			textCase = "uppercase"
		}
		for _, v := range [][2]string{
			{"font", "var(--spin-font-" + r.Face + ")"}, {"size", size}, {"lh", lh},
			{"weight", fmt.Sprint(r.Weight)}, {"tracking", fmt.Sprintf("%gem", r.Tracking)}, {"case", textCase},
		} {
			fmt.Fprintf(&b, "\t--spin-rank-%s-%s: %s;\n", name, v[0], v[1])
		}
	}
	return b.String()
}

// weightVars is the three ranks a weight says (type.weight_*), which are also the weights fonts/
// ships each face at.
func weightVars(p palette) string {
	return fmt.Sprintf("\t--spin-weight-strong: %d;\n\t--spin-weight-medium: %d;\n\t--spin-weight-regular: %d;\n",
		p.Type.WeightStrong, p.Type.WeightMedium, p.Type.WeightRegular)
}

// terminalVars is the terminal's roles, then its sixteen colours in a program's order, as
// --<prefix>-<name>: hex.
func terminalVars(p palette, prefix string) string {
	c, err := p.Terminal.colors()
	if err != nil {
		panic("palette.toml's terminal: " + err.Error())
	}
	var b strings.Builder
	for _, k := range append(append([]string{}, terminalRoles...), ansi...) {
		fmt.Fprintf(&b, "\t--%s-%s: %s;\n", prefix, strings.ReplaceAll(k, "_", "-"), c[k].hex())
	}
	return b.String()
}

// hsl writes a color as shadcn's variables hold it: "H S% L%", for hsl(var(--x)).
func hsl(c rgb) string {
	mx, mn := math.Max(c.r, math.Max(c.g, c.b)), math.Min(c.r, math.Min(c.g, c.b))
	l := (mx + mn) / 2
	var h, s float64
	if d := mx - mn; d > 0 {
		s = d / (1 - math.Abs(2*l-1))
		switch mx {
		case c.r:
			h = math.Mod((c.g-c.b)/d, 6)
		case c.g:
			h = (c.b-c.r)/d + 2
		default:
			h = (c.r-c.g)/d + 4
		}
		h *= 60
		if h < 0 {
			h += 360
		}
	}
	return fmt.Sprintf("%.1f %.1f%% %.1f%%", h, s*100, l*100)
}

// perceptionJS is every pair and how it held, for index.html's table.
func perceptionJS(results []result) string {
	type row struct {
		Mode, Kind, What string
		Contrast         float64            `json:",omitempty"`
		Distance         map[string]float64 `json:",omitempty"`
		Floor, Worst     float64
		OK               bool
	}
	rows := make([]row, 0, len(results))
	for _, r := range results {
		d := map[string]float64{}
		for k, v := range r.distance {
			d[k] = math.Round(v*10) / 10
		}
		if r.distance == nil {
			d = nil
		}
		rows = append(rows, row{r.mode, r.kind, r.what, math.Round(r.contrast*100) / 100, d, r.floor, r.worst, r.ok})
	}
	b, _ := json.Marshal(rows)
	return "// Written by `task palette`: every pair palette.toml is held to, and how it held.\nexport const perception = " + string(b) + ";\n"
}

// simulateSVG is each deficiency's matrix as an SVG filter, for index.html's "See as": the
// same matrices the checks use, applied in linear RGB as the model is.
func simulateSVG() string {
	var b strings.Builder
	b.WriteString("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"0\" height=\"0\" style=\"position:absolute\">\n")
	b.WriteString("<!-- Written by `task palette`: Machado, Oliveira and Fernandes 2009, severity 1.0, in linear RGB. -->\n")
	for _, f := range []struct {
		id string
		m  [3][3]float64
	}{{"protan", protan}, {"deutan", deutan}, {"tritan", tritan}} {
		var v []string
		for _, row := range f.m {
			v = append(v, fmt.Sprintf("%g %g %g 0 0", row[0], row[1], row[2]))
		}
		v = append(v, "0 0 0 1 0")
		fmt.Fprintf(&b, "<filter id=\"%s\" color-interpolation-filters=\"linearRGB\"><feColorMatrix type=\"matrix\" values=\"%s\"/></filter>\n", f.id, strings.Join(v, " "))
	}
	b.WriteString("</svg>\n")
	return b.String()
}

// fluid is a size that grows with the viewport from the phone's width to the desktop's, as a
// clamp() in rem, so that a reader's zoom still scales it: [min, max] in px at those widths.
func fluid(p palette, name string) string {
	s, ok := p.Type.Fluid[name]
	if !ok {
		panic("palette.toml's type.fluid has no " + name)
	}
	lo, hi := float64(p.Layout.Phone), float64(p.Layout.Desktop)
	slope := float64(s[1]-s[0]) / (hi - lo)
	base := float64(s[0]) - slope*lo
	return fmt.Sprintf("clamp(%.4grem, %.4grem + %.4gvw, %.4grem)", float64(s[0])/16, base/16, slope*100, float64(s[1])/16)
}
