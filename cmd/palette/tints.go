package main

// The solid colours a tint makes over a role, each written once, so that what the outputs write and
// what the checker holds are the same colour.

// selectedTint is selected, and where you are: the accent at tint.selected over the surface a
// selected row, a selected card and the navigation's current item sit on.
func selectedTint(p palette, c map[string]rgb) rgb {
	return c["accent"].over(c["surface"], p.Tint.Selected)
}

// spotLights is what lights the spot - its accent, dark's accent_text since the spot is a dark plane
// in either theme, and the mark's blue - and the alphas each is at where it is strongest.
func spotLights(p palette, dark map[string]rgb, isDark bool) (accent, blue rgb, at glow, err error) {
	at = p.Glow.Light
	if isDark {
		at = p.Glow.Dark
	}
	blue, err = parseHex(p.Brand["blue"])
	return dark["accent_text"], blue, at, err
}

// kbdOnFill is a key hint's edge on a filled button: the fill's label at tint.kbd over the fill.
func kbdOnFill(p palette, c map[string]rgb) rgb {
	return c["on_accent"].over(c["accent"], p.Tint.Kbd)
}

// usageBands is a machine's last hour over the panel its row is on: what it is lent above its own
// cores, the accent at chart.usage.lent, and what it used, success at chart.usage.used.
func usageBands(p palette, c map[string]rgb) (lent, used rgb) {
	return c["accent"].over(c["surface"], p.Chart.Usage.Lent), c["success"].over(c["surface"], p.Chart.Usage.Used)
}
