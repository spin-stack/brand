package main

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"testing"
)

const root = "../.."

// shipped is the files fonts/ has to hold for a face to be one a consumer can serve: the latin
// subset at each weight the palette gives a rank, named as @fontsource names them, and the
// face's licence.
func shipped(p palette, face string) []string {
	files := []string{"LICENSE-" + strings.ReplaceAll(face, " ", "-") + ".txt"}
	for _, w := range append(weights(p), p.Type.HeadingWeight) {
		if f := faceFile(face, w); !slices.Contains(files, f) {
			files = append(files, f)
		}
	}
	return files
}

// A face an output names and fonts/ does not ship is drawn in the reader's fallback with nothing
// failing: the page loads, in another face. So every font stack dist/ writes leads with a face
// whose files are in fonts/, at every weight the palette ranks, and fonts/ holds no other face.
func TestEveryFaceAnOutputNamesIsShipped(t *testing.T) {
	p := readPalette(t)
	files := written(t, p)

	named := map[string][]string{}
	stack := regexp.MustCompile(`--[a-z-]*font[a-z-]*:\s*([^;]+);`)
	for _, name := range []string{"tokens.css", "starlight.css", "dashboard.css", "t3code.css"} {
		faces := 0
		for _, m := range stack.FindAllStringSubmatch(string(files[name]), -1) {
			if strings.HasPrefix(m[1], "var(") {
				continue
			}
			first, _, _ := strings.Cut(m[1], ",")
			face := strings.Trim(strings.TrimSpace(first), `'"`)
			named[face] = append(named[face], name)
			faces++
		}
		if faces == 0 {
			t.Fatalf("%s names no face: the test no longer reads how it writes them", name)
		}
	}
	var tokens struct {
		Type struct{ Sans, Mono string } `json:"type"`
	}
	if err := json.Unmarshal(files["tokens.json"], &tokens); err != nil {
		t.Fatal(err)
	}
	if tokens.Type.Sans == "" || tokens.Type.Mono == "" {
		t.Fatal("tokens.json's type names no sans or no mono")
	}
	named[tokens.Type.Sans] = append(named[tokens.Type.Sans], "tokens.json")
	named[tokens.Type.Mono] = append(named[tokens.Type.Mono], "tokens.json")

	want := map[string]bool{}
	for face, by := range named {
		for _, f := range shipped(p, face) {
			want[f] = true
			if _, err := os.Stat(filepath.Join(root, "fonts", f)); err != nil {
				t.Errorf("%v name the face %q, and fonts/ has no %s", by, face, f)
			}
		}
	}
	have, err := os.ReadDir(filepath.Join(root, "fonts"))
	if err != nil {
		t.Fatal(err)
	}
	for _, h := range have {
		if !want[h.Name()] {
			t.Errorf("fonts/%s is of no face at a weight the outputs name", h.Name())
		}
	}
}

// dist/fonts.css declares the palette's two faces at each weight fonts/ ships, each from its own
// file there: a rule whose file is missing, or a face at a weight it does not declare, leaves the
// pages that link it drawing that weight in a fallback.
func TestTheFacesSheetDeclaresEachShippedFile(t *testing.T) {
	p := readPalette(t)
	css := string(written(t, p)["fonts.css"])
	rule := regexp.MustCompile(`@font-face \{ font-family: '([^']+)'; src: url\(\.\./fonts/([^)]+)\) format\('woff2'\); font-weight: (\d+);`)
	declared := map[string]bool{}
	for _, m := range rule.FindAllStringSubmatch(css, -1) {
		family, file, weight := m[1], m[2], m[3]
		declared[family+" "+weight] = true
		if family != p.Type.Sans && family != p.Type.Mono {
			t.Errorf("fonts.css declares %q, which is neither of the palette's faces", family)
		}
		if _, err := os.Stat(filepath.Join(root, "fonts", file)); err != nil {
			t.Errorf("fonts.css gives %q at %s the file %s, which fonts/ has not", family, weight, file)
		}
	}
	for _, face := range []string{p.Type.Sans, p.Type.Mono} {
		for _, w := range weights(p) {
			if !declared[fmt.Sprintf("%s %d", face, w)] {
				t.Errorf("fonts.css does not declare %q at %d", face, w)
			}
		}
	}
	if n := strings.Count(css, "@font-face"); n != len(declared) {
		t.Errorf("fonts.css has %d @font-face rules and %d the test reads: it no longer reads how they are written", n, len(declared))
	}
}

// The faces are declared once, in dist/fonts.css. Every page this repository publishes that draws
// in the palette - it links dist/tokens.css - links fonts.css too, and no page and no stylesheet
// of its own declares a face: a page that did would draw a face fonts.css does not, or the same
// face from another file, and change apart from the rest.
func TestEveryPageTakesTheFacesFromTheOneSheet(t *testing.T) {
	var pages, sheets []string
	for _, pattern := range []string{"*.html", "*/*.html", "*.css", "*/*.css"} {
		found, err := filepath.Glob(filepath.Join(root, pattern))
		if err != nil {
			t.Fatal(err)
		}
		for _, f := range found {
			rel, _ := filepath.Rel(root, f)
			switch {
			case strings.HasPrefix(rel, "dist/"):
			case strings.HasSuffix(rel, ".html"):
				pages = append(pages, rel)
			default:
				sheets = append(sheets, rel)
			}
		}
	}
	if !slices.Contains(pages, "target.html") || !slices.Contains(sheets, "lab.css") {
		t.Fatalf("pages %v and sheets %v: the test no longer finds what it holds", pages, sheets)
	}
	links := func(page, file string, raw []byte) bool {
		href, _ := filepath.Rel(filepath.Dir(page), file)
		return strings.Contains(string(raw), `<link rel="stylesheet" href="`+href+`">`)
	}
	for _, f := range append(pages, sheets...) {
		raw, err := os.ReadFile(filepath.Join(root, f))
		if err != nil {
			t.Fatal(err)
		}
		if strings.Contains(string(raw), "@font-face") {
			t.Errorf("%s declares a face of its own: link dist/fonts.css instead", f)
		}
		if strings.HasSuffix(f, ".html") && links(f, "dist/tokens.css", raw) && !links(f, "dist/fonts.css", raw) {
			t.Errorf("%s draws in the palette and does not link dist/fonts.css", f)
		}
	}
}
