package main

// The solid colours a tint makes over a role, each written once, so that what the outputs write and
// what the checker holds are the same colour.

// selectedTint is selected, and where you are: the accent at tint.selected over the surface a
// selected row, a selected card and the navigation's current item sit on.
func selectedTint(p palette, c map[string]rgb) rgb {
	return c["accent"].over(c["surface"], p.Tint.Selected)
}

// spotGrid is the spot's one texture, a hairline of its grid: the spot's accent - dark's
// accent_text, since the spot is a dark plane in either theme - at tint.spot_grid over the spot.
func spotGrid(p palette, c, dark map[string]rgb) rgb {
	return dark["accent_text"].over(c["spot"], p.Tint.SpotGrid)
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
