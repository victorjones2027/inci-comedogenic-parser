package inciparser

import "testing"

func TestTokenizeAndOnePercent(t *testing.T) {
	raw := "Aqua (Water), Glycerin, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Niacinamide, Panthenol, Phenoxyethanol, Parfum"
	toks := Tokenize(raw)
	if len(toks) != 7 {
		t.Fatalf("expected 7 tokens, got %d: %#v", len(toks), toks)
	}
	line := EstimateOnePercentLine(toks)
	if line != 5 {
		t.Fatalf("expected 1%% line at index 5, got %d", line)
	}
	if got := PositionalWeight(0, line, false); got != 1.25 {
		t.Fatalf("expected 1.25 top-5 weight, got %v", got)
	}
	if got := PositionalWeight(6, line, false); got != 0.22 {
		t.Fatalf("expected 0.22 trace weight, got %v", got)
	}
}
