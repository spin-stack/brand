package main

import (
	"encoding/json"
	"fmt"
	"math"
	"regexp"
	"strconv"
	"strings"
	"testing"

	"github.com/BurntSushi/toml"
)

func readPalette(t *testing.T) palette {
	t.Helper()
	var p palette
	if _, err := toml.DecodeFile("../../palette.toml", &p); err != nil {
		t.Fatal(err)
	}
	return p
}

func written(t *testing.T, p palette) map[string][]byte {
	t.Helper()
	results, err := holds(p)
	if err != nil {
		t.Fatal(err)
	}
	files, err := outputs(p, results)
	if err != nil {
		t.Fatal(err)
	}
	return files
}

// blocks is a stylesheet's rules in order, each its selector and its variables by name.
type block struct {
	selector string
	vars     map[string]string
}

func blocks(css []byte) []block {
	var out []block
	for _, m := range regexp.MustCompile(`(?s)([^{}/]+?) \{(.*?)\}`).FindAllStringSubmatch(string(css), -1) {
		b := block{selector: strings.TrimSpace(m[1]), vars: map[string]string{}}
		for _, v := range regexp.MustCompile(`--([a-z0-9-]+): ([^;]+);`).FindAllStringSubmatch(m[2], -1) {
			b.vars[v[1]] = v[2]
		}
		out = append(out, b)
	}
	return out
}

// A consumer draws a control, a corner, a page's frame and its navigation at the palette's sizes
// only if the file it copies says them: each output carries each size its consumer draws, as
// palette.toml has it.
func TestEveryOutputCarriesTheSizesItsConsumerDraws(t *testing.T) {
	p := readPalette(t)
	files := written(t, p)
	px := func(n int) string { return fmt.Sprintf("%dpx", n) }
	rem := func(n int) string { return fmt.Sprintf("%grem", float64(n)/16) }
	app := map[string]string{
		"spin-control-sm": rem(p.Controls.Sm), "spin-control-md": rem(p.Controls.Md), "spin-control-lg": rem(p.Controls.Lg),
		"spin-kbd": rem(p.Controls.Kbd), "spin-sidebar-app": rem(p.Layout.SidebarApp), "spin-bar": rem(p.Layout.Bar),
		"spin-radius-xs": px(p.Layout.RadiusXs), "spin-radius-sm": px(p.Layout.RadiusSm), "spin-radius": px(p.Layout.Radius),
		"spin-width-card-min": rem(p.Layout.WidthCardMin),
		"spin-spot-grid-size": rem(p.Layout.SpotGrid),
		"spin-signal-width":   rem(p.Layout.Signal[0]), "spin-signal-height": rem(p.Layout.Signal[1]),
		"spin-width-figure": rem(p.Layout.WidthFigure), "spin-mark": rem(p.Layout.Mark),
		"spin-width-key": rem(p.Layout.WidthKey), "spin-width-search": rem(p.Layout.WidthSearch),
		"spin-usage-width": rem(p.Chart.Usage.Width), "spin-usage-height": rem(p.Chart.Usage.Height),
		"spin-blink": fmt.Sprintf("%dms", p.Motion.Blink.Period), "spin-blink-times": fmt.Sprint(p.Motion.Blink.Times),
	}
	for _, k := range spaceSteps {
		app["spin-space-"+k] = rem(p.Layout.Space[k])
	}
	for file, want := range map[string]map[string]string{
		"tokens.css": merge(app, map[string]string{"spin-sidebar": fmt.Sprintf("%drem", p.Layout.Sidebar)}),
		// shadcn's --radius is a card's corner, what holds things.
		"dashboard.css": merge(app, map[string]string{"radius": px(p.Layout.Radius)}),
		"starlight.css": {"sl-sidebar-width": fmt.Sprintf("%drem", p.Layout.Sidebar)},
	} {
		got := map[string]string{}
		for _, b := range blocks(files[file]) {
			if strings.HasPrefix(b.selector, "@media") {
				continue
			}
			for k, v := range b.vars {
				got[k] = v
			}
		}
		for name, v := range want {
			if got[name] != v {
				t.Errorf("%s: --%s is %q, want %q", file, name, got[name], v)
			}
		}
	}

	var tokens struct {
		Layout struct {
			SidebarApp, Sidebar, RadiusSm, Radius int
			Density                               map[string]map[string]int
		}
		Controls map[string]int
	}
	if err := json.Unmarshal(files["tokens.json"], &tokens); err != nil {
		t.Fatal(err)
	}
	for name, got := range map[string][2]int{
		"SidebarApp": {tokens.Layout.SidebarApp, p.Layout.SidebarApp}, "Sidebar": {tokens.Layout.Sidebar, p.Layout.Sidebar},
		"RadiusSm": {tokens.Layout.RadiusSm, p.Layout.RadiusSm}, "Radius": {tokens.Layout.Radius, p.Layout.Radius},
		"Density.comfortable.row": {tokens.Layout.Density["comfortable"]["row"], p.Layout.Density["comfortable"]["row"]},
	} {
		if got[0] != got[1] {
			t.Errorf("tokens.json: layout.%s is %d, want %d", name, got[0], got[1])
		}
	}
	for name, want := range map[string]int{"Sm": p.Controls.Sm, "Md": p.Controls.Md, "Lg": p.Controls.Lg, "Kbd": p.Controls.Kbd} {
		if tokens.Controls[name] != want {
			t.Errorf("tokens.json: controls.%s is %d, want %d", name, tokens.Controls[name], want)
		}
	}
}

// What is read or pressed is as large as the root says, so no output writes one in px but the least a
// pointer's target is; a line and a corner are px whatever the root is.
func TestOnlyALineACornerAndATargetAreInPx(t *testing.T) {
	files := written(t, readPalette(t))
	for _, file := range []string{"tokens.css", "dashboard.css"} {
		for _, b := range blocks(files[file]) {
			for name, v := range b.vars {
				if regexp.MustCompile(`^\d+px$`).MatchString(v) && !regexp.MustCompile(`radius|^spin-target`).MatchString(name) {
					t.Errorf("%s: --%s is %s, which grows with neither a person's text nor a wide window", file, name, v)
				}
			}
		}
	}
}

// Zooming in never draws a letter smaller: the window it leaves is narrower by as much as a pixel is
// larger, and the root of a narrower window is less. Until the first width a letter is a person's own
// size, and from the second it is as much larger as palette.toml says.
func TestALetterIsNeverSmallerZoomedIn(t *testing.T) {
	p := readPalette(t)
	files := written(t, p)
	from, to := float64(p.Layout.Root[0]), float64(p.Layout.Root[1])
	for _, file := range []string{"tokens.css", "dashboard.css"} {
		m := regexp.MustCompile(`--spin-root: clamp\(100%, ([\d.]+)vw, ([\d.]+)%\);`).FindSubmatch(files[file])
		if m == nil {
			t.Fatalf("%s has no --spin-root", file)
		}
		vw, _ := strconv.ParseFloat(string(m[1]), 64)
		most, _ := strconv.ParseFloat(string(m[2]), 64)
		root := func(window, own float64) float64 { return max(own, min(vw*window/100, most*own/100)) }
		for _, own := range []float64{16, 20} {
			for window := 390.0; window <= 3840; window++ {
				last := root(window, own)
				for _, zoom := range []float64{1.1, 1.25, 1.5, 1.75, 2, 2.5, 3} {
					if now := zoom * root(window/zoom, own); now < last-1e-9 {
						t.Fatalf("%s: a window of %g px at %g%% draws a root of %g, and %g at the zoom before", file, window, zoom*100, now, last)
					} else {
						last = now
					}
				}
			}
		}
		for window, want := range map[float64]float64{390: 16, from: 16, to: 16 * to / from, 2560: 16 * to / from} {
			if got := root(window, 16); math.Abs(got-want) > 1e-9 {
				t.Errorf("%s: a window of %g px has a root of %g, want %g", file, window, got, want)
			}
		}
	}
}

// A page drawn in either density has every size: each output that draws a dashboard carries
// comfortable on its root and compact under its attribute, each with every size palette.toml sets.
func TestEveryOutputCarriesBothDensities(t *testing.T) {
	p := readPalette(t)
	files := written(t, p)
	for _, file := range []string{"tokens.css", "dashboard.css"} {
		found := map[string]bool{}
		for _, b := range blocks(files[file]) {
			for _, name := range densities {
				sel := fmt.Sprintf("[data-density='%s']", name)
				if name == densities[0] {
					sel = ":root, " + sel
				}
				if b.selector != sel {
					continue
				}
				found[name] = true
				for _, k := range densitySizes {
					want := fmt.Sprintf("%grem", float64(p.Layout.Density[name][k])/16)
					if got := b.vars["spin-"+strings.ReplaceAll(k, "_", "-")]; got != want {
						t.Errorf("%s %s: --spin-%s is %q, want %q", file, sel, k, got, want)
					}
				}
			}
		}
		for _, name := range densities {
			if !found[name] {
				t.Errorf("%s has no block for %s", file, name)
			}
		}
	}
}

// A density that leaves a size out, a space step that is missing, and a movement that runs for 5 s
// or longer are refused before anything is written.
func TestASizeLeftOutOrAMovementThatDoesNotStopIsRefused(t *testing.T) {
	for what, tc := range map[string]struct {
		plant func(*palette)
		write func(palette) string
	}{
		"compact without its row":  {func(p *palette) { delete(p.Layout.Density["compact"], "row") }, densityBlocks},
		"a density nothing writes": {func(p *palette) { p.Layout.Density["roomy"] = p.Layout.Density["compact"] }, densityBlocks},
		"a space step missing":     {func(p *palette) { delete(p.Layout.Space, "md") }, spaceVars},
		"a blink for 6 s":          {func(p *palette) { p.Motion.Blink = movement{Period: 1000, Times: 6} }, motionVars},
		"a blink that never runs":  {func(p *palette) { p.Motion.Blink.Times = 0 }, motionVars},
	} {
		t.Run(what, func(t *testing.T) {
			p := readPalette(t)
			tc.plant(&p)
			defer func() {
				if recover() == nil {
					t.Error("written without a complaint")
				}
			}()
			tc.write(p)
		})
	}
}

// The spot's grid is a texture and never a rule: each of its hairlines is nearer the spot than the
// spot's border is, in both themes, as drawn and in every view.
func TestTheSpotsGridIsNearerTheSpotThanItsBorder(t *testing.T) {
	p := readPalette(t)
	dark, err := colors(p.Dark)
	if err != nil {
		t.Fatal(err)
	}
	for _, m := range []mode{p.Dark, p.Light} {
		c, err := colors(m)
		if err != nil {
			t.Fatal(err)
		}
		grid := dark["accent_text"].over(c["spot"], p.Tint.SpotGrid)
		for _, v := range views {
			g := deltaE00(v.fn(grid.linear()).lab(), v.fn(c["spot"].linear()).lab())
			b := deltaE00(v.fn(c["spot_border"].linear()).lab(), v.fn(c["spot"].linear()).lab())
			if g == 0 || g >= b {
				t.Errorf("spot %s, %s: the grid is ΔE00 %.1f from the spot and its border %.1f", c["spot"].hex(), v.name, g, b)
			}
		}
	}
}

// Each pattern the destination draws has its colour in each output that draws a dashboard, in both
// themes: a consumer that has no variable for one writes its own.
func TestEveryOutputCarriesThePatternsTheDestinationDraws(t *testing.T) {
	files := written(t, readPalette(t))
	for _, tc := range []struct {
		file, theme string
		names       []string
	}{
		{"tokens.css", "spin-page", []string{
			"spin-selected", "spin-spot-accent", "spin-spot-grid", "spin-kbd-fill-border", "spin-muted-badge",
			"spin-usage-own", "spin-usage-lent", "spin-usage-used", "spin-usage-line",
			"spin-shadow-overlay", "spin-shadow-card", "spin-shadow-lift", "spin-shadow-spot", "spin-shadow-control", "spin-shadow-action",
			"spin-spot-glow", "spin-spot-glow-warning", "spin-spot-glow-error", "spin-action-sheen", "spin-avatar-ring",
			"spin-field", "spin-field-disabled", "spin-warning-fill", "spin-confirm-danger", "spin-on-destructive",
		}},
		{"dashboard.css", "background", []string{
			"selected", "spot-accent", "spot-grid", "kbd-fill-border", "muted-subtle",
			"usage-own", "usage-lent", "usage-used", "usage-line",
			"shadow-overlay", "shadow-card", "shadow-lift", "shadow-spot", "shadow-control", "shadow-action",
			"spot-glow", "spot-glow-warning", "spot-glow-error", "action-sheen", "avatar-ring",
			"field", "field-disabled", "warning-fill", "confirm-danger", "destructive-foreground",
		}},
	} {
		var themes int
		for _, b := range blocks(files[tc.file]) {
			if b.vars[tc.theme] == "" {
				continue
			}
			themes++
			for _, name := range tc.names {
				if b.vars[name] == "" {
					t.Errorf("%s %s has no --%s", tc.file, b.selector, name)
				}
			}
		}
		if themes != 2 {
			t.Errorf("%s: %d themes, want dark and light", tc.file, themes)
		}
	}
}

func merge(a, b map[string]string) map[string]string {
	out := map[string]string{}
	for k, v := range a {
		out[k] = v
	}
	for k, v := range b {
		out[k] = v
	}
	return out
}

// A button's outline and an input's edge are two variables in the outputs that draw controls, in
// both themes: the input's edge is what holds 3:1 on the page, and the outline is the quieter of
// the two. One variable for both is what drew every secondary button with the heaviest line on
// the screen.
func TestAButtonsOutlineIsQuieterThanAnInputsEdge(t *testing.T) {
	files := written(t, readPalette(t))
	for _, tc := range []struct {
		file, page, outline, input string
		parse                      func(string) (rgb, error)
	}{
		{"tokens.css", "spin-page", "spin-control-border", "spin-border-strong", parseHex},
		{"dashboard.css", "background", "control-border", "input", parseHSL},
	} {
		var themes int
		for _, b := range blocks(files[tc.file]) {
			if b.vars[tc.page] == "" {
				continue
			}
			themes++
			var c [3]rgb
			for i, name := range []string{tc.page, tc.outline, tc.input} {
				v, err := tc.parse(b.vars[name])
				if err != nil {
					t.Fatalf("%s %s: --%s: %v", tc.file, b.selector, name, err)
				}
				c[i] = v
			}
			outline, input := contrast(c[1], c[0]), contrast(c[2], c[0])
			if input < nonText {
				t.Errorf("%s %s: --%s on --%s is %.2f:1, under 3", tc.file, b.selector, tc.input, tc.page, input)
			}
			if outline >= input {
				t.Errorf("%s %s: --%s is %.2f:1 on the page and --%s %.2f:1: the outline is not the quieter", tc.file, b.selector, tc.outline, outline, tc.input, input)
			}
		}
		if themes != 2 {
			t.Fatalf("%s: %d themes carry --%s, want dark and light", tc.file, themes, tc.page)
		}
	}
}

func parseHSL(s string) (rgb, error) {
	var h, sat, l float64
	if _, err := fmt.Sscanf(s, "%f %f%% %f%%", &h, &sat, &l); err != nil {
		return rgb{}, fmt.Errorf("%q is not H S%% L%%: %w", s, err)
	}
	return fromHSL(h, sat/100, l/100), nil
}

// Each pair this palette holds a quiet line, a plane or the spot by fails when the palette breaks
// it, in the theme that broke it and by its own name: a check nothing can fail holds nothing.
func TestAQuietLineOrPlaneThatIsNotToldApartFails(t *testing.T) {
	for _, tc := range []struct {
		pair  string
		plant func(*mode)
	}{
		{"hairline on page", func(m *mode) { m.Hairline = m.Page }},
		{"a secondary button's outline on page", func(m *mode) { m.Border = m.Page }},
		{"a secondary button's outline on surface", func(m *mode) { m.Border = m.Surface }},
		{"a row under the pointer | page", func(m *mode) { m.Raised = m.Page }},
		{"a row under the pointer | its panel", func(m *mode) { m.Raised = m.Surface }},
		// The action is lifted to the surface in light and to the overlay in dark.
		{"a row's action under the pointer | its row", func(m *mode) { m.Surface, m.Overlay = m.Raised, m.Raised }},
		// The spot: its words read on it, its rules show on it, and a state on it is dark's.
		{"spot_text on spot", func(m *mode) { m.SpotText = m.Spot }},
		{"spot_muted (what explains, a label) on spot", func(m *mode) { m.SpotMuted = m.Spot }},
		{"spot_border on spot", func(m *mode) { m.SpotBorder = m.Spot }},
		{"dark's error on spot", func(m *mode) { m.Spot = "#EE7BB0" }},
		{"dark's accent_text on spot", func(m *mode) { m.Spot = "#54CFF5" }},
		// Selected: a plane told from its panel, and every word on it in its own colour.
		{"the selected tint | surface", func(m *mode) { m.Accent = m.Surface }},
		{"muted on the selected tint", func(m *mode) { m.Muted = m.Surface }},
		{"error on the selected tint", func(m *mode) { m.Error = m.Surface }},
		// A confirmation that takes something away: a plane told from its panel, what it says on it, and
		// its edge and its verb's fill.
		{"a confirmation that takes | surface", func(m *mode) { m.Destructive = m.Surface }},
		{"muted on a confirmation that takes", func(m *mode) { m.Muted = m.Surface }},
		{"border_strong (its name's field) on a confirmation that takes", func(m *mode) { m.BorderStrong = m.Surface }},
		{"destructive (its edge, its verb) | a confirmation that takes", func(m *mode) { m.Destructive = m.Surface }},
		// A machine's last hour: its band shows on its panel, and its line on what it used.
		{"what a machine is lent | its panel", func(m *mode) { m.Accent = m.Surface }},
		{"the usage line (success) on what it used", func(m *mode) { m.Success = m.Surface }},
	} {
		for _, theme := range []string{"dark", "light"} {
			t.Run(theme+" "+tc.pair, func(t *testing.T) {
				p := readPalette(t)
				if got := pairs(t, p, tc.pair); !got["dark"] || !got["light"] {
					t.Fatalf("as written the pair holds in %v, want both themes", got)
				}
				other := "light"
				if theme == "dark" {
					tc.plant(&p.Dark)
				} else {
					tc.plant(&p.Light)
					other = "dark"
				}
				got := pairs(t, p, tc.pair)
				if got[theme] {
					t.Errorf("%s: the pair holds with the two colours the same", theme)
				}
				if !got[other] {
					t.Errorf("%s: the pair fails for a change to %s", other, theme)
				}
			})
		}
	}
}

// pairs is whether the named pair holds, by theme; a theme the checker has no such pair for is
// absent.
func pairs(t *testing.T, p palette, what string) map[string]bool {
	t.Helper()
	results, err := holds(p)
	if err != nil {
		t.Fatal(err)
	}
	out := map[string]bool{}
	for _, r := range results {
		if r.what == what {
			out[r.mode] = r.ok
		}
	}
	if len(out) != 2 {
		t.Fatalf("%q is held in %d themes, want 2", what, len(out))
	}
	return out
}

// The hairline is there to be quieter than the border: nearer the page, in both themes, as drawn.
func TestTheHairlineIsNearerThePageThanTheBorder(t *testing.T) {
	results, err := holds(readPalette(t))
	if err != nil {
		t.Fatal(err)
	}
	drawn := map[string]float64{}
	for _, r := range results {
		if r.what == "hairline on page" || r.what == "border on page" {
			drawn[r.mode+" "+r.what] = r.distance["drawn"]
		}
	}
	for _, theme := range []string{"dark", "light"} {
		h, b := drawn[theme+" hairline on page"], drawn[theme+" border on page"]
		if h == 0 || h >= b {
			t.Errorf("%s: hairline is ΔE00 %.1f from the page and border %.1f", theme, h, b)
		}
	}
}

// A reader who asked for reduced motion sees every movement at its end state (palette.toml's
// [motion]): in each output that times movement, every duration it writes is nothing under
// prefers-reduced-motion and every count of times is none, whoever wrote the variable.
func TestReducedMotionStillsEveryDurationAndRepeat(t *testing.T) {
	files := written(t, readPalette(t))
	for _, file := range []string{"tokens.css", "dashboard.css"} {
		var timed, still map[string]string
		for _, b := range blocks(files[file]) {
			switch b.selector {
			case ":root":
				if _, ok := b.vars["spin-duration"]; ok {
					timed = b.vars
				}
			case "@media (prefers-reduced-motion: reduce)":
				still = b.vars
			}
		}
		if timed == nil || still == nil {
			t.Fatalf("%s: no :root with --spin-duration, or no reduced-motion block", file)
		}
		for name := range timed {
			want := ""
			switch {
			case strings.HasPrefix(name, "spin-duration"):
				want = "0ms"
			case strings.HasSuffix(name, "-times"):
				want = "0"
			default:
				continue
			}
			if still[name] != want {
				t.Errorf("%s: under reduced motion --%s is %q, want %q", file, name, still[name], want)
			}
		}
	}
}
