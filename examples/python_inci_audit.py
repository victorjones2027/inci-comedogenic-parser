"""Zero-dependency Python stdlib example for PoreLab 1%-line INCI parsing.

Full 912-rule web analyzer: https://noncomedogenicchecker.com/
npm MCP server: https://www.npmjs.com/package/porelab-inci-mcp-server
Go module: https://pkg.go.dev/github.com/victorjones2027/inci-comedogenic-parser@v1.3.0
Open CSV archive (MIT): https://zenodo.org/records/25742538

Note: Educational cosmetic-labeling heuristics only, not medical advice.
"""
from __future__ import annotations

ONE_PERCENT_MARKERS = (
    "phenoxyethanol",
    "xanthan gum",
    "carbomer",
    "sodium hyaluronate",
    "tocopherol",
    "parfum",
    "fragrance",
)


def tokenize_inci(raw: str) -> list[str]:
    """Split an INCI string while keeping parenthetical synonyms intact."""
    tokens: list[str] = []
    buf: list[str] = []
    depth = 0
    for ch in raw:
        if ch in "([":
            depth += 1
            buf.append(ch)
        elif ch in ")]":
            depth = max(0, depth - 1)
            buf.append(ch)
        elif ch in ",;\n" and depth == 0:
            item = "".join(buf).strip()
            buf.clear()
            if item:
                tokens.append(item)
        else:
            buf.append(ch)
    tail = "".join(buf).strip()
    if tail:
        tokens.append(tail)
    return tokens


def estimate_one_percent_line(tokens: list[str]) -> int:
    """Return 0-based index of the first common FDA/EU 1%-line marker, or -1."""
    for idx, tok in enumerate(tokens):
        low = tok.lower().strip()
        for marker in ONE_PERCENT_MARKERS:
            if low == marker or low.startswith(marker + " ") or low.startswith(marker + "("):
                return idx
    return -1


def positional_weight(idx: int, one_pct_line: int, rinse_off: bool = False) -> float:
    """Compute PoreLab heuristic weight for a token index."""
    if one_pct_line >= 0 and idx >= one_pct_line:
        weight = 0.22
    elif idx < 5:
        weight = 1.25
    else:
        weight = 0.70
    return weight * 0.45 if rinse_off else weight


if __name__ == "__main__":
    sample = "Aqua (Water), Glycerin, Niacinamide, Oleic Acid, Polyglyceryl-3 Oleate, Phenoxyethanol, Parfum"
    toks = tokenize_inci(sample)
    line = estimate_one_percent_line(toks)
    print(f"tokens={len(toks)} one_pct_line={line} ({toks[line] if line >= 0 else 'none'})")
