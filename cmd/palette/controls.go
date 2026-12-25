package main

// The fills a button takes under the pointer and when pressed, derived from the roles so that a
// consumer does not invent them (the dashboard wrote primary/90: the accent at 90% over the page,
// lighter in dark and darker in light, and its white label under 4.5:1 in one of them).
//
// A solid fill - the accent, the destructive - moves away from its own lightness, by tint.fill
// under the pointer and twice it when pressed: black over it, or white over a fill that is already
// ink. The fill decides and not the theme: an action can be ink, as light's navy was until
// 2026-12-01, where black over it is a step nobody sees, and the same theme's destructive a mid
// red, where white over it takes its white label under 4.5:1. A quiet fill - a secondary button's -
// steps one surface up.
//
// What is typed into has a ground of its own, and what cannot be steps back from it.
//
// A list's row under the pointer or the keyboard is a plane, and an action in it under the
// pointer the next one, so that neither is drawn with a line.
type states struct {
	accentHover, accentActive           rgb
	destructiveHover, destructiveActive rgb
	control, controlHover               rgb
	outline                             rgb
	field, fieldDisabled                rgb
	row, rowAction                      rgb
	line                                rgb
}

// inkFill is the CIELAB lightness under which a solid fill lightens. Measured at tint.fill 0.12, in
// grey, navy, red and cyan: from L* 32 up, black over a fill is told from it in every view (the
// hover tier), and under L* 32 a white label holds 4.5:1 on white over the fill, pressed. A mid
// fill is far above it (the reds and blues a white label reads on are L* 44 to 50) and the mark's
// navy far below (L* 8).
const inkFill = 32

func controlStates(p palette, c map[string]rgb, isDark bool) states {
	step := func(fill rgb, n float64) rgb {
		toward := rgb{0, 0, 0}
		if fill.linear().lab().l < inkFill {
			toward = rgb{1, 1, 1}
		}
		return toward.over(fill, p.Tint.Fill*n)
	}
	s := states{
		accentHover: step(c["accent"], 1), accentActive: step(c["accent"], 2),
		destructiveHover: step(c["destructive"], 1), destructiveActive: step(c["destructive"], 2),
		// A secondary button is a step off the page: raised in dark, the surface in light, where
		// raised read as a disabled grey. Under the pointer, the next step.
		control: c["surface"], controlHover: c["raised"],
		// A secondary button's outline is the border, never the input's edge: a button has its
		// word to say what it is, and an empty input only its edge (palette.toml's [controls]).
		outline: c["border"],
		// In light a field is white, on white under its edge: raised is the grey of what is off.
		field: c["surface"], fieldDisabled: c["page"],
		// A row is in a section's panel, on the surface ([layout]), so under the pointer it takes
		// the step past the surface; its action under the pointer is lifted back to white, the
		// one plane light has past raised that is told from it.
		row: c["raised"], rowAction: c["surface"],
		// A menu's line is on the overlay, which in dark is past a row's step: half a fill's step
		// over it, or the line under the pointer was the darkest of them.
		line: c["raised"],
	}
	if isDark {
		s.control, s.controlHover = c["raised"], c["overlay"]
		s.field, s.fieldDisabled = c["raised"], c["surface"]
		s.rowAction = c["overlay"]
		s.line = step(c["overlay"], 0.5)
	}
	return s
}
