package main

import (
	"fmt"
	"testing"
)

// A consumer sets a rank of type whole from the file it copies: tokens.css and dashboard.css each
// carry every rank's six properties, at the size, weight and face palette.toml gives it.
func TestEveryOutputCarriesThePagesRanks(t *testing.T) {
	p := readPalette(t)
	files := written(t, p)
	for _, file := range []string{"tokens.css", "dashboard.css"} {
		got := map[string]string{}
		for _, b := range blocks(files[file]) {
			for k, v := range b.vars {
				got[k] = v
			}
		}
		for _, name := range ranks {
			r := p.Type.Rank[name]
			want := map[string]string{"font": "var(--spin-font-" + r.Face + ")", "weight": fmt.Sprint(r.Weight)}
			if r.Step != "" {
				want["size"] = fmt.Sprintf("%grem", float64(p.Type.DenseScale[r.Step][0])/16)
			} else {
				want["size"] = fluid(p, r.Fluid)
			}
			for _, prop := range []string{"font", "size", "lh", "weight", "tracking", "case"} {
				v, ok := got["spin-rank-"+name+"-"+prop]
				if !ok {
					t.Errorf("%s has no --spin-rank-%s-%s", file, name, prop)
				} else if w, ok := want[prop]; ok && v != w {
					t.Errorf("%s: --spin-rank-%s-%s is %q, want %q", file, name, prop, v, w)
				}
			}
		}
		if got["spin-rank-label-case"] != "uppercase" {
			t.Errorf("%s: the label is set in %q, not in capitals", file, got["spin-rank-label-case"])
		}
	}
}

// A rank is one size at one weight fonts/ ships, in one of the two faces: a rank that is not is
// refused before anything is written.
func TestARankOffTheScaleOrTheShippedWeightsIsRefused(t *testing.T) {
	for what, plant := range map[string]func(*rank){
		"a step the scale has not":     func(r *rank) { r.Step = "5xl" },
		"a step and a fluid heading":   func(r *rank) { r.Fluid, r.Leading = "h2", 1.2 },
		"a weight fonts/ doesn't ship": func(r *rank) { r.Weight = 700 },
		"a face that is neither":       func(r *rank) { r.Face = "serif" },
	} {
		t.Run(what, func(t *testing.T) {
			p := readPalette(t)
			r := p.Type.Rank["label"]
			plant(&r)
			p.Type.Rank["label"] = r
			defer func() {
				if recover() == nil {
					t.Error("written without a complaint")
				}
			}()
			rankVars(p)
		})
	}
}
