package main

import (
	"fmt"
	"math"
	"strings"
)

// A result is one pair held to its floor: WCAG contrast where one of the two is read, CIEDE2000
// in every view where the two must be told apart.
type result struct {
	mode, kind, what string
	contrast         float64            // 0 when the pair is not held by contrast
	distance         map[string]float64 // ΔE00 by view; nil when the pair is not held by distance
	floor            float64
	worst            float64 // the floor in the worst view
	tritan           float64 // a separate floor through tritanopia, 0 for none
	ok               bool
}

func (r result) String() string {
	mark := "ok  "
	if !r.ok {
		mark = "FAIL"
	}
	if r.distance == nil {
		return fmt.Sprintf("%s %-5s %-9s %-44s %5.2f:1 (floor %.1f)", mark, r.mode, r.kind, r.what, r.contrast, r.floor)
	}
	var b strings.Builder
	for _, v := range views {
		fmt.Fprintf(&b, " %s %.1f", v.name, r.distance[v.name])
	}
	return fmt.Sprintf("%s %-5s %-9s %-44s ΔE00 floor %.0f/%.0f:%s", mark, r.mode, r.kind, r.what, r.floor, r.worst, b.String())
}

// Contrast floors, WCAG 2.2: body text at AAA where it is the product's own text, secondary text
// and links at AA, and what a person must see to operate a control - an input's edge, the focus
// ring, an indicator - at 3:1 (1.4.11).
const (
	bodyText  = 7.0
	text      = 4.5
	largeText = 3.0 // from 24 px, or 18.66 px at 700: a figure, at 30
	nonText   = 3.0
	stacked   = 1.4 // one part of a bar on the next, with a pixel of the panel between them
)

// Distance tiers, after CONSTRUCT's (spin-stack/brand's THEMING.md says why each): as drawn, and
// in the worst view.
var tiers = map[string][2]float64{
	"edge":    {3, 2},   // two surfaces that meet with nothing between them
	"line":    {6, 4},   // a 1px border against the surface outside it
	"state":   {10, 6},  // selected against not selected
	"hover":   {3, 2},   // a step under the pointer
	"meaning": {20, 10}, // hue that carries meaning: status against status and against the accent,
	// a chart's series against the one drawn next to it, and a chart's statuses against each other
	"service": {10, 6}, // two services of a trace, any two: marks a few pixels high, each with its
	// service's name printed beside it, so the hue is a second cue and not the only one
	"red": {20, 6}, // a service against the red of a destructive action: as drawn it is not taken
	// for red (meaning's floor); through protanopia and deuteranopia a green and a red of one
	// lightness are one whoever picks them, so there it is told apart as two services are
}

// meaningTritan is the floor for meaning through tritanopia, where blue and green are one: a
// status shown by hue alone is not allowed anyway (THEMING.md), so this keeps them apart, not
// readable by hue alone.
const meaningTritan = 6

func holds(p palette) ([]result, error) {
	var out []result
	// A state on the spot is dark's, in either theme: the spot is a dark plane in both.
	darkColors, err := colors(p.Dark)
	if err != nil {
		return nil, fmt.Errorf("dark: %w", err)
	}
	for _, m := range []struct {
		name string
		m    mode
	}{{"dark", p.Dark}, {"light", p.Light}} {
		c, err := colors(m.m)
		if err != nil {
			return nil, fmt.Errorf("%s: %w", m.name, err)
		}
		surfaces := []string{"page", "surface", "raised", "overlay"}
		white := rgb{1, 1, 1}
		hold := func(kind, what string, fg, bg rgb, floor float64) {
			r := result{mode: m.name, kind: kind, what: what, contrast: contrast(fg, bg), floor: floor}
			r.ok = r.contrast >= floor
			out = append(out, r)
		}
		apart := func(tier, what string, a, b rgb, tritan float64) {
			f := tiers[tier]
			r := result{mode: m.name, kind: tier, what: what, distance: map[string]float64{}, floor: f[0], worst: f[1], tritan: tritan, ok: true}
			for _, v := range views {
				d := deltaE00(v.fn(a.linear()).lab(), v.fn(b.linear()).lab())
				r.distance[v.name] = d
				floor := f[1]
				switch {
				case v.name == "drawn":
					floor = f[0]
				case tritan > 0 && v.name == "tritan":
					floor = tritan
				}
				if d < floor {
					r.ok = false
				}
			}
			out = append(out, r)
		}

		for _, s := range surfaces {
			hold("text", "text on "+s, c["text"], c[s], bodyText)
			hold("text", "muted on "+s, c["muted"], c[s], text)
			hold("text", "accent_text on "+s, c["accent_text"], c[s], text)
			for _, st := range []string{"success", "warning", "error"} {
				hold("text", st+" on "+s, c[st], c[s], text)
			}
		}
		// A state's badge: its colour as text on its colour as a tint, wherever a badge sits.
		for _, s := range []string{"page", "surface", "raised"} {
			for _, st := range []string{"success", "warning", "error", "accent_text"} {
				hold("text", st+" on its badge over "+s, c[st], c[st].over(c[s], p.Tint.Badge), text)
			}
		}
		for _, s := range []string{"page", "surface"} {
			hold("text", "label on "+s, c["label"], c[s], text)
		}
		// Selected, and where you are: every word keeps its colour on the tint, so nothing on a
		// selected row, a selected card or the navigation's current item turns to another.
		selected := selectedTint(p, c)
		hold("text", "text on the selected tint", c["text"], selected, bodyText)
		for _, k := range []string{"muted", "label", "accent_text", "success", "warning", "error"} {
			hold("text", k+" on the selected tint", c[k], selected, text)
		}
		// What says selected is the accent beside the tint: a row's leading edge, a card's edge.
		hold("non-text", "the accent (a selection's edge) on the selected tint", c["accent"], selected, nonText)
		hold("non-text", "the accent (a selected card's edge) on surface", c["accent"], c["surface"], nonText)
		// A confirmation stands on the selected tint or, when it takes something away, on a tint of the
		// destructive, over a panel or on the page: its words, the safer thing's verb and the focus ring
		// (accent_text), a refusal's words, the name's field, and the edge that says it waits.
		danger := confirmDanger(p, c, m.name == "dark")
		hold("text", "text on a confirmation that takes", c["text"], danger, bodyText)
		for _, k := range []string{"muted", "accent_text", "error"} {
			hold("text", k+" on a confirmation that takes", c[k], danger, text)
		}
		hold("non-text", "border_strong (its name's field) on a confirmation that takes", c["border_strong"], danger, nonText)
		hold("non-text", "border_strong (a field) on a confirmation", c["border_strong"], selected, nonText)
		hold("non-text", "the accent (a confirmation's edge) on page", c["accent"], c["page"], nonText)
		for _, s := range []string{"page", "surface"} {
			hold("non-text", "destructive (the edge of a confirmation that takes) on "+s, c["destructive"], c[s], nonText)
		}
		// A state's tile and a row's state chip: the state's icon or mark on its tint, wherever a row
		// is - its panel, under the pointer, selected - and at rest, muted's. Its word is beside it
		// on the row, in the text's colour.
		for _, g := range []struct {
			name string
			c    rgb
		}{{"surface", c["surface"]}, {"raised", c["raised"]}, {"the selected tint", selected}} {
			for _, st := range []string{"success", "warning", "error", "accent_text", "muted"} {
				hold("non-text", st+" (a tile's icon, a chip's mark) on its tint over "+g.name, c[st], c[st].over(g.c, p.Tint.Badge), nonText)
			}
		}
		// The spot: its words on it, and a state and its accent on it in dark's colour, on the spot as
		// it is and where each of its lights is strongest. What is written in a light depends on which:
		// the eyebrow is where the verdict begins, in the accent, or in success or error where the
		// verdict is that; a segment of the signal is any state; and a figure is, behind the last.
		lights, err := lightsOf(p, darkColors, m.name == "dark")
		if err != nil {
			return nil, err
		}
		for _, on := range []struct {
			name                    string
			l                       light
			words, segments, figure []string
		}{
			{"spot", light{c["spot"], 1}, []string{"success", "warning", "error", "accent_text"}, nil, nil},
			{"spot lit by its accent", lights.calm, []string{"success", "accent_text"}, []string{"warning", "error"}, nil},
			{"spot where something waits", lights.warning, []string{"accent_text"}, []string{"success", "warning", "error"}, nil},
			{"spot where something failed", lights.failed, []string{"error"}, []string{"success", "warning"}, nil},
			{"spot lit behind its figures", lights.figures, nil, nil, []string{"success", "warning", "error"}},
		} {
			lit := on.l.c.over(c["spot"], on.l.at)
			hold("text", "spot_text on "+on.name, c["spot_text"], lit, bodyText)
			hold("text", "spot_muted (what explains, a label) on "+on.name, c["spot_muted"], lit, text)
			for _, st := range on.words {
				hold("text", "dark's "+st+" on "+on.name, darkColors[st], lit, text)
			}
			for _, st := range on.segments {
				hold("non-text", "dark's "+st+" (a segment) on "+on.name, darkColors[st], lit, nonText)
			}
			for _, st := range on.figure {
				hold("text", "dark's "+st+" (a figure) on "+on.name, darkColors[st], lit, largeText)
			}
		}
		// A meter: where what it says is held ends, in its state's ink, on its track. A waiting one's
		// fill is not its ink, and is told from the track and from the other two.
		for _, st := range []string{"success", "warning", "error"} {
			hold("non-text", st+" (where what a meter says is held ends) on its track", c[st], c["border"], nonText)
		}
		apart("state", "warning_fill (a waiting meter) | its track", c["warning_fill"], c["border"], 0)
		for _, st := range []string{"success", "error"} {
			apart("meaning", "warning_fill (a waiting meter) | "+st, c["warning_fill"], c[st], meaningTritan)
		}
		// A machine's last hour: its line and its own cores' dashes on what it used and what it is
		// lent, and on the panel.
		lent, used := usageBands(p, c)
		hold("non-text", "the usage line (success) on what it used", c["success"], used, nonText)
		hold("non-text", "its own cores' dashes (muted) on what it is lent", c["muted"], lent, nonText)
		hold("non-text", "its own cores' dashes (muted) on surface", c["muted"], c["surface"], nonText)
		hold("text", "on_accent on accent", c["on_accent"], c["accent"], text)
		hold("text", "on_accent on accent under its sheen", c["on_accent"], white.over(c["accent"], p.Tint.Sheen), text)
		hold("text", "white on destructive", white, c["destructive"], text)
		st := controlStates(p, c, m.name == "dark")
		hold("text", "on_accent on accent under the pointer", c["on_accent"], st.accentHover, text)
		hold("text", "on_accent on accent pressed", c["on_accent"], st.accentActive, text)
		hold("text", "white on destructive under the pointer", white, st.destructiveHover, text)
		hold("text", "white on destructive pressed", white, st.destructiveActive, text)
		hold("text", "text on a secondary button", c["text"], st.control, bodyText)
		hold("text", "text on a secondary button under the pointer", c["text"], st.controlHover, bodyText)
		hold("text", "text on a field", c["text"], st.field, bodyText)
		hold("text", "muted (what a field takes) on a field", c["muted"], st.field, text)
		hold("text", "muted (its value) on a disabled field", c["muted"], st.fieldDisabled, text)
		hold("text", "text on a menu's line under the pointer", c["text"], st.line, bodyText)
		hold("non-text", "error (the icon of what takes away) on a menu's line under the pointer", c["error"], st.line, nonText)
		hold("non-text", "accent_text (the focus ring) on a menu's line under the pointer", c["accent_text"], st.line, nonText)
		hold("non-text", "border_strong (a field's edge) on it", c["border_strong"], st.field, nonText)
		hold("non-text", "border_strong (a disabled choice's mark) on it", c["border_strong"], st.fieldDisabled, nonText)
		for _, s := range []string{"page", "surface", "raised"} {
			hold("non-text", "border_strong on "+s, c["border_strong"], c[s], nonText)
			// The ring is accent_text, not the accent: a 2 px ring is a line, and the accent is a
			// fill's colour, light's under 4.5:1 on raised (palette.toml's [light]).
			hold("non-text", "accent_text (the focus ring) on "+s, c["accent_text"], c[s], nonText)
		}

		apart("edge", "page | surface", c["page"], c["surface"], 0)
		apart("edge", "surface | raised", c["surface"], c["raised"], 0)
		apart("edge", "page | raised", c["page"], c["raised"], 0)
		apart("line", "border on page", c["border"], c["page"], 0)
		apart("line", "border on raised", c["border"], c["raised"], 0)
		// The page alone: a hairline is quieter than border because nothing asks it to show on a
		// surface, and nothing here says it does.
		apart("line", "hairline on page", c["hairline"], c["page"], 0)
		apart("edge", "spot | page", c["spot"], c["page"], 0)
		apart("line", "spot_border on spot", c["spot_border"], c["spot"], 0)
		apart("line", "spot_border on page", c["spot_border"], c["page"], 0)
		// The selected tint is a plane, told from what it sits on as a step under the pointer is;
		// the accent at its edge is what is told apart as selected.
		for _, s := range []string{"page", "surface"} {
			apart("hover", "the selected tint | "+s, selected, c[s], 0)
			apart("hover", "hover tint over "+s+" | "+s, c["accent"].over(c[s], p.Tint.Hover), c[s], 0)
		}
		apart("state", "the accent (a selection's edge) | the selected tint", c["accent"], selected, 0)
		// A confirmation that takes something away is told from what it is over, its edge and its verb's
		// fill from its ground, and its Cancel from either ground. From one that takes nothing it is told
		// by its words, so its hue is a second cue and held as a plane is.
		for _, s := range []string{"page", "surface"} {
			apart("hover", "a confirmation that takes | "+s, danger, c[s], 0)
		}
		apart("hover", "a confirmation that takes | one that does not", danger, selected, 0)
		apart("state", "destructive (its edge, its verb) | a confirmation that takes", c["destructive"], danger, 0)
		apart("edge", "a secondary button (Cancel) | a confirmation that takes", st.control, danger, 0)
		apart("edge", "a secondary button (Cancel) | a confirmation", st.control, selected, 0)
		apart("line", "a key hint's edge on a fill | the fill", kbdOnFill(p, c), c["accent"], 0)
		apart("edge", "what a machine is lent | its panel", lent, c["surface"], 0)
		apart("edge", "what a machine used | its panel", used, c["surface"], 0)
		apart("hover", "a menu's line under the pointer | the menu", st.line, c["overlay"], 0)
		apart("hover", "accent under the pointer | accent", st.accentHover, c["accent"], 0)
		apart("hover", "destructive under the pointer | destructive", st.destructiveHover, c["destructive"], 0)
		apart("hover", "secondary under the pointer | secondary", st.controlHover, st.control, 0)
		apart("edge", "secondary button | page", st.control, c["page"], 0)
		// Where a secondary button is drawn: on the page, and on the surface of a panel's header.
		for _, s := range []string{"page", "surface"} {
			apart("line", "a secondary button's outline on "+s, st.outline, c[s], 0)
		}
		apart("edge", "a field | a disabled one", st.field, st.fieldDisabled, 0)
		// Where a field is: in a panel, and in an editor, which is the page's plane. In light it is
		// white on a white panel and its edge alone says it; dark's edge did not.
		if m.name == "dark" {
			for _, s := range []string{"page", "surface"} {
				apart("edge", "a field | "+s, st.field, c[s], 0)
			}
		}
		apart("hover", "a row under the pointer | page", st.row, c["page"], 0)
		apart("hover", "a row under the pointer | its panel", st.row, c["surface"], 0)
		apart("hover", "a row's action under the pointer | its row", st.rowAction, st.row, 0)
		for _, pair := range [][2]string{
			{"success", "error"}, {"success", "warning"}, {"warning", "error"},
			{"accent", "success"}, {"accent", "error"},
		} {
			apart("meaning", pair[0]+" | "+pair[1], c[pair[0]], c[pair[1]], meaningTritan)
		}
	}
	term, err := terminalHolds(p)
	if err != nil {
		return nil, err
	}
	out = append(out, term...)
	ch, err := chartHolds(p)
	if err != nil {
		return nil, err
	}
	out = append(out, ch...)
	av, err := avatarHolds(p)
	if err != nil {
		return nil, err
	}
	out = append(out, av...)
	tr, err := traceHolds(p)
	if err != nil {
		return nil, err
	}
	out = append(out, tr...)
	for _, r := range out {
		if math.IsNaN(r.contrast) {
			return nil, fmt.Errorf("%s %s: not a number", r.mode, r.what)
		}
	}
	return out, nil
}

// terminalHolds is the terminal's pairs, the same in either theme: its text on its background,
// each ANSI colour on it, and the foreground on what a program or a person paints under a cell -
// ANSI black and the selection. The cursor is a block the character under it reads on.
func terminalHolds(p palette) ([]result, error) {
	c, err := p.Terminal.colors()
	if err != nil {
		return nil, fmt.Errorf("terminal: %w", err)
	}
	var out []result
	hold := func(what string, fg, bg rgb, floor float64) {
		r := result{mode: "term", kind: "text", what: what, contrast: contrast(fg, bg), floor: floor}
		r.ok = r.contrast >= floor
		out = append(out, r)
	}
	bg := c["background"]
	hold("foreground on background", c["foreground"], bg, bodyText)
	for _, k := range ansi {
		switch k {
		case "black":
			hold("foreground on black", c["foreground"], c[k], bodyText)
		case "white", "bright_white":
			hold(k+" on background", c[k], bg, bodyText)
		default:
			hold(k+" on background", c[k], bg, text)
		}
	}
	hold("foreground on selection", c["foreground"], c["selection"], bodyText)
	hold("background on cursor", bg, c["cursor"], text)
	r := result{mode: "term", kind: "non-text", what: "cursor on background", contrast: contrast(c["cursor"], bg), floor: nonText}
	r.ok = r.contrast >= nonText
	out = append(out, r)
	return out, nil
}

// avatarHolds is a person's initials on each stop of the avatar's gradient, as text: a colour
// between two stops is between their lightnesses, so what holds at every stop holds across it.
func avatarHolds(p palette) ([]result, error) {
	stops, ink, err := p.Avatar.colors()
	if err != nil {
		return nil, err
	}
	var out []result
	for i, s := range stops {
		r := result{mode: "both", kind: "text", what: fmt.Sprintf("avatar text on stop %d", i+1), contrast: contrast(ink, s), floor: text}
		r.ok = r.contrast >= text
		out = append(out, r)
	}
	return out, nil
}

// chartHolds is the chart's colours, one set for both modes: each a line or a fill that holds
// 3:1 on either mode's page, each series apart from the one drawn next to it, and each status
// apart from the others.
func chartHolds(p palette) ([]result, error) {
	series, statuses, err := p.Chart.colors()
	if err != nil {
		return nil, fmt.Errorf("chart: %w", err)
	}
	dark, err := colors(p.Dark)
	if err != nil {
		return nil, err
	}
	light, err := colors(p.Light)
	if err != nil {
		return nil, err
	}
	var out []result
	hold := func(what string, fg rgb) {
		for _, m := range []struct {
			mode string
			c    map[string]rgb
		}{{"dark", dark}, {"light", light}} {
			for _, on := range []string{"page", "surface"} {
				r := result{mode: m.mode, kind: "non-text", what: what + " on " + on, contrast: contrast(fg, m.c[on]), floor: nonText}
				r.ok = r.contrast >= nonText
				out = append(out, r)
			}
		}
	}
	apart := func(mode, tier, what string, a, b rgb) {
		f := tiers[tier]
		r := result{mode: mode, kind: tier, what: what, distance: map[string]float64{}, floor: f[0], worst: f[1], ok: true}
		for _, v := range views {
			d := deltaE00(v.fn(a.linear()).lab(), v.fn(b.linear()).lab())
			r.distance[v.name] = d
			floor := f[1]
			if v.name == "drawn" {
				floor = f[0]
			}
			if d < floor {
				r.ok = false
			}
		}
		out = append(out, r)
	}
	for i, c := range series {
		hold(fmt.Sprintf("series %d", i+1), c)
		if i > 0 {
			apart("chart", "meaning", fmt.Sprintf("series %d | series %d", i, i+1), series[i-1], c)
		}
	}
	for _, s := range chartStatuses {
		hold(s, statuses[s])
	}
	for i, a := range chartStatuses {
		for _, b := range chartStatuses[i+1:] {
			apart("chart", "meaning", a+" | "+b, statuses[a], statuses[b])
		}
	}
	// The console's bars, on a panel in each theme: every part shows on it; one is told from what it is
	// stacked on by its lightness, a level from the next and from info, which most of a bar is, and an
	// amount's part in the text's ink from the rest; and no two levels are one hue.
	for _, m := range []struct {
		name string
		c    map[string]rgb
		bars bars
	}{{"dark", dark, p.Chart.Dark.Bars}, {"light", light, p.Chart.Light.Bars}} {
		parts, err := m.bars.colors()
		if err != nil {
			return nil, fmt.Errorf("chart: %s: %w", m.name, err)
		}
		against := func(kind, what string, a, b rgb, floor float64) {
			r := result{mode: m.name, kind: kind, what: what, contrast: contrast(a, b), floor: floor}
			r.ok = r.contrast >= floor
			out = append(out, r)
		}
		for i, l := range levels {
			against("non-text", "a bar's "+l+" on surface", parts[l], m.c["surface"], nonText)
			if i > 0 {
				against("stacked", "a bar's "+levels[i-1]+" on "+l, parts[levels[i-1]], parts[l], stacked)
			}
			for _, under := range levels[i+1:] {
				tier := "meaning"
				if l == "info" {
					tier = "service"
				}
				apart(m.name, tier, "a bar's "+l+" | "+under, parts[l], parts[under])
			}
		}
		against("stacked", "a bar's error on info", parts["error"], parts["info"], stacked)
		against("stacked", "a bar's part in text on the rest", m.c["text"], parts["bar"], stacked)
		against("stacked", "a bar's part in text on quiet", m.c["text"], parts["quiet"], stacked)
	}
	return out, nil
}

// traceHolds is a trace's services, in each theme: each read on the page, where the count of a
// span's children is written in it and, in the page's colour, on it; each a bar that shows on a
// selected row; each apart from error, which a failed span takes in a service's place, and from
// red; and every one apart from every other, since a name's hash picks them and any two can share
// a trace.
func traceHolds(p palette) ([]result, error) {
	darkSet, lightSet, err := p.Trace.colors()
	if err != nil {
		return nil, fmt.Errorf("trace: %w", err)
	}
	var out []result
	for _, m := range []struct {
		name     string
		m        mode
		services []rgb
	}{{"dark", p.Dark, darkSet}, {"light", p.Light, lightSet}} {
		c, err := colors(m.m)
		if err != nil {
			return nil, fmt.Errorf("%s: %w", m.name, err)
		}
		hold := func(kind, what string, fg, bg rgb, floor float64) {
			r := result{mode: m.name, kind: kind, what: what, contrast: contrast(fg, bg), floor: floor}
			r.ok = r.contrast >= floor
			out = append(out, r)
		}
		apart := func(tier, what string, a, b rgb) {
			f := tiers[tier]
			r := result{mode: m.name, kind: tier, what: what, distance: map[string]float64{}, floor: f[0], worst: f[1], ok: true}
			for _, v := range views {
				d := deltaE00(v.fn(a.linear()).lab(), v.fn(b.linear()).lab())
				r.distance[v.name] = d
				floor := f[1]
				if v.name == "drawn" {
					floor = f[0]
				}
				if d < floor {
					r.ok = false
				}
			}
			out = append(out, r)
		}
		for i, s := range m.services {
			name := fmt.Sprintf("service %d", i+1)
			hold("text", name+" on page", s, c["page"], text)
			hold("non-text", name+" on raised", s, c["raised"], nonText)
			apart("meaning", name+" | error", s, c["error"])
			apart("red", name+" | destructive", s, c["destructive"])
			for j, o := range m.services[i+1:] {
				apart("service", fmt.Sprintf("%s | service %d", name, i+j+2), s, o)
			}
		}
	}
	return out, nil
}

// colors reads a mode's roles by name.
func colors(m mode) (map[string]rgb, error) {
	named := map[string]string{
		"page": m.Page, "surface": m.Surface, "raised": m.Raised, "overlay": m.Overlay,
		"border": m.Border, "hairline": m.Hairline, "border_strong": m.BorderStrong, "text": m.Text, "muted": m.Muted,
		"accent": m.Accent, "accent_text": m.AccentText, "on_accent": m.OnAccent, "label": m.Label,
		"success": m.Success, "warning": m.Warning, "error": m.Error, "destructive": m.Destructive,
		"warning_fill": m.WarningFill,
		"spot":         m.Spot, "spot_text": m.SpotText, "spot_muted": m.SpotMuted, "spot_border": m.SpotBorder,
	}
	return parseNamed(named)
}

// parseNamed parses every color by its name, failing on one that is missing.
func parseNamed(named map[string]string) (map[string]rgb, error) {
	out := map[string]rgb{}
	for name, hex := range named {
		if hex == "" {
			return nil, fmt.Errorf("%s has no color", name)
		}
		c, err := parseHex(hex)
		if err != nil {
			return nil, fmt.Errorf("%s: %w", name, err)
		}
		out[name] = c
	}
	return out, nil
}
