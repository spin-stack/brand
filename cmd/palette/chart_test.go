package main

import (
	"fmt"
	"strings"
	"testing"
)

// The dashboard and the laboratory draw a chart in the palette's colours only if the file each copies
// says them: the series and the statuses once, and what the console's bars are drawn in under each
// theme's selector, every level a log has among them.
func TestTheDashboardAndTheLaboratoryTakeEveryChartColour(t *testing.T) {
	p := readPalette(t)
	files := written(t, p)
	for _, tc := range []struct{ file, prefix, dark, light string }{
		{"dashboard.css", "chart-", ".dark", ":root"},
		{"tokens.css", "spin-chart-", ":root, .spin-dark", ":root[data-theme='light']"},
	} {
		got := map[string]map[string]string{}
		for _, b := range blocks(files[tc.file]) {
			for k, v := range b.vars {
				if name, ok := strings.CutPrefix(k, tc.prefix); ok {
					if got[b.selector] == nil {
						got[b.selector] = map[string]string{}
					}
					got[b.selector][name] = v
				}
			}
		}
		for i, hex := range p.Chart.Series {
			if v := got[":root"][fmt.Sprintf("series-%d", i+1)]; v != hex {
				t.Errorf("%s: series %d is %q, want %s", tc.file, i+1, v, hex)
			}
		}
		for selector, b := range map[string]bars{tc.dark: p.Chart.Dark.Bars, tc.light: p.Chart.Light.Bars} {
			for name, hex := range map[string]string{"bar": b.Bar, "quiet": b.Quiet, "level-fatal": b.Fatal, "level-error": b.Error, "level-warn": b.Warn, "level-info": b.Bar, "level-debug": b.Quiet} {
				if v := got[selector][name]; v != hex {
					t.Errorf("%s %s: %s is %q, want %s", tc.file, selector, name, v, hex)
				}
			}
		}
	}
}

// Two parts of one bar that a person cannot tell apart are refused, as the states' own inks were:
// light's warning under its error.
func TestTwoLevelsOfOneBarAreToldApart(t *testing.T) {
	p := readPalette(t)
	p.Chart.Light.Bars.Warn = p.Light.Warning
	results, err := chartHolds(p)
	if err != nil {
		t.Fatal(err)
	}
	for _, r := range results {
		if r.what == "a bar's error on warn" && r.mode == "light" {
			if r.ok {
				t.Errorf("error on the warning's ink holds at %.2f:1", r.contrast)
			}
			return
		}
	}
	t.Error("no check holds error on warn")
}
