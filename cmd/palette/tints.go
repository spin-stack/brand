package main

import "fmt"

// The solid colours a tint makes over a role, each written once, so that what the outputs write and
// what the checker holds are the same colour.

// selectedTint is selected, and where you are: the accent at tint.selected over the surface a
// selected row, a selected card and the navigation's current item sit on.
func selectedTint(p palette, c map[string]rgb) rgb {
	return c["accent"].over(c["surface"], p.Tint.Selected)
}

// confirmDanger is what a confirmation that takes something away stands on: the destructive at
// confirm.light or confirm.dark over the surface.
func confirmDanger(p palette, c map[string]rgb, isDark bool) rgb {
	at := p.Confirm.Light
	if isDark {
		at = p.Confirm.Dark
	}
	return c["destructive"].over(c["surface"], at)
}

// light is one light on the spot: its colour, and its alpha where it is strongest.
type light struct {
	c  rgb
	at float64
}

// spotLights is what lights the spot: from the corner its verdict begins in, what the verdict says -
// calm, something waits, something failed - and from the one behind its last figure, the mark's blue.
// The spot is a dark plane in either theme, so its accent and its error are dark's.
type spotLights struct{ calm, warning, failed, figures light }

func lightsOf(p palette, dark map[string]rgb, isDark bool) (spotLights, error) {
	at := p.Glow.Light
	if isDark {
		at = p.Glow.Dark
	}
	blue, err := parseHex(p.Brand["blue"])
	if err != nil {
		return spotLights{}, fmt.Errorf("brand.blue: %w", err)
	}
	return spotLights{
		calm: light{dark["accent_text"], at.Accent}, warning: light{blue, at.Warning}, failed: light{dark["error"], at.Error},
		figures: light{blue, at.Blue},
	}, nil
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
