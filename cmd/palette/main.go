// Command palette checks palette.toml - every pair of colors that carries meaning, for contrast
// and for perceptual distance as drawn, on real panels and through each deficiency of colour
// vision - and writes it out in dist/ for each place that draws Spinbox. With -check it writes
// nothing and fails when dist/ is not what palette.toml makes, or when a pair is below its floor.
// What a browser makes in dist/ (drawn) it neither writes nor checks.
package main

import (
	"bytes"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"slices"
	"sort"

	"github.com/BurntSushi/toml"
)

// mode is one theme's roles, each a color.
type mode struct {
	Page, Surface, Raised, Overlay string
	Border                         string
	// A separator on the page, held against the page alone.
	Hairline                string
	BorderStrong            string `toml:"border_strong"`
	Text, Muted             string
	Accent                  string
	AccentText              string `toml:"accent_text"`
	OnAccent                string `toml:"on_accent"`
	Label                   string
	Success, Warning, Error string
	// Warning as a fill, a meter's, where the ink of light's is brown.
	WarningFill string `toml:"warning_fill"`
	Destructive string
	// The spot, a page's verdict: its plane, its words, and its edge and rules.
	Spot       string
	SpotText   string `toml:"spot_text"`
	SpotMuted  string `toml:"spot_muted"`
	SpotBorder string `toml:"spot_border"`
}

type terminal struct {
	Background, Foreground, Cursor, Selection             string
	Black, Red, Green, Yellow, Blue, Magenta, Cyan, White string
	BrightBlack                                           string `toml:"bright_black"`
	BrightRed                                             string `toml:"bright_red"`
	BrightGreen                                           string `toml:"bright_green"`
	BrightYellow                                          string `toml:"bright_yellow"`
	BrightBlue                                            string `toml:"bright_blue"`
	BrightMagenta                                         string `toml:"bright_magenta"`
	BrightCyan                                            string `toml:"bright_cyan"`
	BrightWhite                                           string `toml:"bright_white"`
}

// ansi is the sixteen colours by palette.toml's names, in the order a program numbers them.
var ansi = []string{
	"black", "red", "green", "yellow", "blue", "magenta", "cyan", "white",
	"bright_black", "bright_red", "bright_green", "bright_yellow", "bright_blue", "bright_magenta", "bright_cyan", "bright_white",
}

// terminalRoles is the terminal's roles before the sixteen colours, in the order they are written.
var terminalRoles = []string{"background", "foreground", "cursor", "selection"}

// colors reads the terminal's roles and colours by palette.toml's names.
func (t terminal) colors() (map[string]rgb, error) {
	named := map[string]string{
		"background": t.Background, "foreground": t.Foreground, "cursor": t.Cursor, "selection": t.Selection,
		"black": t.Black, "red": t.Red, "green": t.Green, "yellow": t.Yellow,
		"blue": t.Blue, "magenta": t.Magenta, "cyan": t.Cyan, "white": t.White,
		"bright_black": t.BrightBlack, "bright_red": t.BrightRed, "bright_green": t.BrightGreen,
		"bright_yellow": t.BrightYellow, "bright_blue": t.BrightBlue, "bright_magenta": t.BrightMagenta,
		"bright_cyan": t.BrightCyan, "bright_white": t.BrightWhite,
	}
	return parseNamed(named)
}

// chart is the colours a chart draws with, one set for both modes (palette.toml says why), each
// theme's own for the console's bars, and the alphas a machine's last hour is drawn at in a
// dashboard's row, in the theme's roles.
type chart struct {
	Series                  []string
	Good, Warning, Critical string
	Dark, Light             struct{ Bars bars }
	Usage                   struct {
		Lent, Used    float64
		Width, Height int
	}
}

// bars is what the console's own charts count in: Bar what is counted, Quiet what steps back beside
// it, and the levels that are a state.
type bars struct{ Bar, Quiet, Fatal, Error, Warn string }

// levels are a log's, worst first, as they are stacked from the top.
var levels = []string{"fatal", "error", "warn", "info", "debug"}

// colors is a theme's bars, parsed: bar and quiet, and every level by its name.
func (b bars) colors() (map[string]rgb, error) {
	m, err := parseNamed(map[string]string{"bar": b.Bar, "quiet": b.Quiet, "fatal": b.Fatal, "error": b.Error, "warn": b.Warn, "info": b.Bar, "debug": b.Quiet})
	if err != nil {
		return nil, fmt.Errorf("bars: %w", err)
	}
	return m, nil
}

// shade is one thing's shadow in each theme.
type shade struct{ Dark, Light string }

// glow is the alphas of the light on the spot: where its verdict begins, by what the verdict says
// (Accent when nothing waits), and Blue behind its last figure.
type glow struct{ Accent, Warning, Error, Blue float64 }

// avatar is a person's avatar: initials in Text on a gradient at Angle degrees through Stops, one
// set for both themes, in a ring of the first stop at Ring.
type avatar struct {
	Angle int
	Stops []string
	Text  string
	Ring  float64
}

// colors is the avatar's stops and its text, parsed.
func (a avatar) colors() (stops []rgb, text rgb, err error) {
	if len(a.Stops) < 2 {
		return nil, rgb{}, fmt.Errorf("avatar: %d stops, a gradient needs two", len(a.Stops))
	}
	for _, s := range a.Stops {
		c, err := parseHex(s)
		if err != nil {
			return nil, rgb{}, fmt.Errorf("avatar: %w", err)
		}
		stops = append(stops, c)
	}
	if text, err = parseHex(a.Text); err != nil {
		return nil, rgb{}, fmt.Errorf("avatar text: %w", err)
	}
	return stops, text, nil
}

// chartStatuses are a threshold's steps, in the order a value climbs through them.
var chartStatuses = []string{"good", "warning", "critical"}

// colors is the series in their order and the statuses by name. Fewer than two series is no
// palette: a chart with one series takes the first, and a palette of one was never checked apart.
func (c chart) colors() ([]rgb, map[string]rgb, error) {
	if len(c.Series) < 2 {
		return nil, nil, fmt.Errorf("%d series, want at least two", len(c.Series))
	}
	series := make([]rgb, 0, len(c.Series))
	for i, hex := range c.Series {
		v, err := parseHex(hex)
		if err != nil {
			return nil, nil, fmt.Errorf("series %d: %w", i+1, err)
		}
		series = append(series, v)
	}
	statuses, err := parseNamed(map[string]string{"good": c.Good, "warning": c.Warning, "critical": c.Critical})
	if err != nil {
		return nil, nil, err
	}
	return series, statuses, nil
}

// trace is the colours that tell a trace's services apart, a set for each theme (palette.toml
// says why they are not the chart's series).
type trace struct{ Dark, Light []string }

// colors is each theme's services in their order. The two sets are one list of slots - the
// dashboard picks a slot by a name's hash, whatever the theme - so they are as long as each other.
func (t trace) colors() (dark, light []rgb, err error) {
	if len(t.Dark) < 2 || len(t.Dark) != len(t.Light) {
		return nil, nil, fmt.Errorf("%d services in dark and %d in light, want the same and at least two", len(t.Dark), len(t.Light))
	}
	for i := range t.Dark {
		d, err := parseHex(t.Dark[i])
		if err != nil {
			return nil, nil, fmt.Errorf("dark service %d: %w", i+1, err)
		}
		l, err := parseHex(t.Light[i])
		if err != nil {
			return nil, nil, fmt.Errorf("light service %d: %w", i+1, err)
		}
		dark, light = append(dark, d), append(light, l)
	}
	return dark, light, nil
}

// rank is one rank of a dashboard page's type, as palette.toml writes it: a face, a size - a step
// of the dense scale, or a fluid heading with its leading - a weight, a tracking in em, and whether
// it is set in capitals.
type rank struct {
	Face     string
	Step     string  `json:",omitempty"`
	Fluid    string  `json:",omitempty"`
	Leading  float64 `json:",omitempty"`
	Weight   int
	Tracking float64
	Upper    bool `json:",omitempty"`
}

// ranks is a dashboard page's ranks in the order it is read: the names the outputs write them by.
var ranks = []string{"title", "verdict", "section", "name", "body", "label", "figure", "axis"}

// densities is the room a page gives, and densitySizes the sizes each sets, in the order the
// outputs write them: every density sets every one, so a page drawn in either has each.
var (
	densities    = []string{"comfortable", "compact"}
	densitySizes = []string{"inset_page", "gap_head", "gap_section", "gap", "inset_card", "inset_spot", "inset_cell", "row", "row_two", "row_item", "tile"}
)

// spaceSteps is the steps a component's parts are spaced by ([layout.space]), smallest first.
var spaceSteps = []string{"3xs", "2xs", "xs", "sm", "md", "lg", "xl", "2xl"}

// movement is what moves on its own: one period in ms, and how many times it runs.
type movement struct{ Period, Times int }

type palette struct {
	Brand map[string]string
	Dark  mode
	Light mode
	Chart chart
	Trace trace
	// A terminal's roles and its sixteen ANSI colours, the same in either theme.
	Terminal terminal
	Tint     struct {
		Hover, Selected, Scrim, Fill, Badge float64
		// The spot's grid over the spot, and a key hint's edge over a fill.
		SpotGrid float64 `toml:"spot_grid"`
		Kbd      float64
		// White under the filled button's top edge, and that edge.
		Sheen     float64
		SheenEdge float64 `toml:"sheen_edge"`
	}
	// The destructive over the surface, per theme, under a confirmation that takes something away.
	Confirm struct{ Dark, Light float64 }
	// The light on the spot, per theme.
	Glow struct{ Dark, Light glow }
	// What lifts a menu or a dialog off what is under it, per theme: a CSS box-shadow. The rest are
	// the same per theme: what a card, one under the pointer, the spot, a control and the filled
	// button rest on.
	Elevation struct {
		Dark, Light                       string
		Card, Lift, Spot, Control, Action shade
	}
	Avatar avatar
	Type   struct {
		Sans, Mono      string
		FallbackSans    string            `toml:"fallback_sans"`
		FallbackMono    string            `toml:"fallback_mono"`
		ReadingSize     int               `toml:"reading_size"`
		DenseSize       int               `toml:"dense_size"`
		DenseScale      map[string][2]int `toml:"dense_scale"`
		LineHeight      float64           `toml:"line_height"`
		WeightStrong    int               `toml:"weight_strong"`
		WeightMedium    int               `toml:"weight_medium"`
		WeightRegular   int               `toml:"weight_regular"`
		HeadingWeight   int               `toml:"heading_weight"`
		HeadingTracking float64           `toml:"heading_tracking"`
		Heading         string
		Display         string
		DisplayTracking float64 `toml:"display_tracking"`
		Fluid           map[string][2]int
		// A dashboard page's ranks of type, by the names in ranks.
		Rank     map[string]rank
		Numeric  string
		Wordmark string
	}
	Layout struct {
		Measure, Sidebar       int
		SidebarApp             int `toml:"sidebar_app"`
		Bar                    int
		SpotGrid               int `toml:"spot_grid"`
		Signal                 [2]int
		WidthFigure            int `toml:"width_figure"`
		Mark                   int
		WidthKey               int `toml:"width_key"`
		WidthSearch            int `toml:"width_search"`
		RadiusXs               int `toml:"radius_xs"`
		RadiusSm               int `toml:"radius_sm"`
		Radius                 int
		RadiusLg               int `toml:"radius_lg"`
		Target                 int
		TargetTouch            int `toml:"target_touch"`
		Phone, Tablet, Desktop int
		WidthPage              int `toml:"width_page"`
		WidthAside             int `toml:"width_aside"`
		WidthPanelMin          int `toml:"width_panel_min"`
		WidthCardMin           int `toml:"width_card_min"`
		WidthInspector         int `toml:"width_inspector"`
		// Each density's sizes by the names in densitySizes, and the space steps by spaceSteps.
		Density map[string]map[string]int
		Space   map[string]int
	}
	// A control's geometry: the heights of a button or an input, the icon in it, the gap between
	// an icon and its word, and a key hint's cap.
	Controls struct {
		Sm, Md, Lg, Icon, Gap, Kbd int
	}
	Motion struct {
		Fast, Base, Slow, Draw int
		Ease                   string
		// What moves on its own: the title's cursor, and a working task's mark.
		Blink, Breathe movement
	}
}

func main() {
	if err := run(); err != nil {
		fmt.Fprintln(os.Stderr, "palette:", err)
		os.Exit(1)
	}
}

func run() error {
	src := flag.String("palette", "palette.toml", "the palette")
	out := flag.String("out", "dist", "where the palette is written")
	check := flag.Bool("check", false, "write nothing; fail if dist/ is not what the palette makes")
	report := flag.Bool("report", false, "print every pair with its contrast and distance in each view")
	flag.Parse()

	var p palette
	md, err := toml.DecodeFile(*src, &p)
	if err != nil {
		return err
	}
	if undecoded := md.Undecoded(); len(undecoded) > 0 {
		return fmt.Errorf("%s: keys nothing reads: %v", *src, undecoded)
	}

	results, err := holds(p)
	if err != nil {
		return err
	}
	failed := 0
	for _, r := range results {
		if !r.ok || *report {
			fmt.Println(r)
		}
		if !r.ok {
			failed++
		}
	}

	files, err := outputs(p, results)
	if err != nil {
		return err
	}
	stale, err := sync(*out, files, *check)
	if err != nil {
		return err
	}
	switch {
	case failed > 0:
		return fmt.Errorf("%d pairs below their floor", failed)
	case *check && len(stale) > 0:
		return fmt.Errorf("dist/ is not what %s makes, run `task palette`: %v", *src, stale)
	}
	if *check {
		fmt.Printf("palette: %d pairs hold, dist/ is what %s makes\n", len(results), *src)
		return nil
	}
	fmt.Printf("palette: %d pairs hold, dist/ written (%d files)\n", len(results), len(files))
	return nil
}

// drawn is what dist/ holds that the palette alone does not make: a pattern's computed style takes
// lab.css, lab.js, world.js and a browser. `task target` writes it, and `task check` holds it to them.
var drawn = []string{"patterns.json"}

// sync makes out hold exactly files, beside what is drawn, and says which differed.
func sync(out string, files map[string][]byte, check bool) ([]string, error) {
	var stale []string
	have, _ := filepath.Glob(filepath.Join(out, "*"))
	for _, h := range have {
		if _, ok := files[filepath.Base(h)]; !ok && !slices.Contains(drawn, filepath.Base(h)) {
			stale = append(stale, filepath.Base(h))
			if !check {
				if err := os.Remove(h); err != nil {
					return nil, err
				}
			}
		}
	}
	names := make([]string, 0, len(files))
	for n := range files {
		names = append(names, n)
	}
	sort.Strings(names)
	for _, n := range names {
		path := filepath.Join(out, n)
		old, err := os.ReadFile(path)
		if err == nil && bytes.Equal(old, files[n]) {
			continue
		}
		stale = append(stale, n)
		if check {
			continue
		}
		if err := os.MkdirAll(out, 0o755); err != nil {
			return nil, err
		}
		if err := os.WriteFile(path, files[n], 0o644); err != nil {
			return nil, err
		}
	}
	return stale, nil
}
