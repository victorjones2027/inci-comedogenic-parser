package inciparser

import "strings"

// OnePercentMarkers lists common INCI ingredients that often mark the FDA/EU 1% line.
var OnePercentMarkers = []string{
	"phenoxyethanol",
	"xanthan gum",
	"carbomer",
	"sodium hyaluronate",
	"tocopherol",
	"parfum",
	"fragrance",
}

// Tokenize splits an INCI ingredient string while preserving parenthetical annotations
// such as "Aqua (Water)" and slash-joined polymers.
func Tokenize(raw string) []string {
	var out []string
	var cur strings.Builder
	depth := 0
	flush := func() {
		tok := strings.TrimSpace(cur.String())
		cur.Reset()
		if tok != "" {
			out = append(out, tok)
		}
	}
	for _, r := range raw {
		switch r {
		case '(', '[':
			depth++
			cur.WriteRune(r)
		case ')', ']':
			if depth > 0 {
				depth--
			}
			cur.WriteRune(r)
		case ',', ';', '\n':
			if depth == 0 {
				flush()
				continue
			}
			cur.WriteRune(r)
		default:
			cur.WriteRune(r)
		}
	}
	flush()
	return out
}

// EstimateOnePercentLine returns the 0-based index of the first common 1%-line marker,
// or -1 when no marker is present.
func EstimateOnePercentLine(tokens []string) int {
	for i, tok := range tokens {
		low := strings.ToLower(strings.TrimSpace(tok))
		for _, m := range OnePercentMarkers {
			if low == m || strings.HasPrefix(low, m+" ") || strings.HasPrefix(low, m+"(") {
				return i
			}
		}
	}
	return -1
}

// PositionalWeight returns the PoreLab leave-on or rinse-off heuristic weight
// for a 0-based token index relative to the estimated 1% threshold line.
func PositionalWeight(idx, onePctLine int, rinseOff bool) float64 {
	var w float64
	switch {
	case onePctLine >= 0 && idx >= onePctLine:
		w = 0.22
	case idx < 5:
		w = 1.25
	default:
		w = 0.70
	}
	if rinseOff {
		w *= 0.45
	}
	return w
}
