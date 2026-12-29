# Viral Skincare INCI Audits (2026): BOJ, CeraVe, Vanicream, Rhode & COSRX

Open, reproducible cosmetic-labeling benchmark built on PoreLab's MIT-licensed **912 canonical INCI rules** (**863 aliases**) with FDA/EU **1%-line positional weighting** (`1.25x` Top-5 core, `0.70x` mid-formula, `0.22x` trace `<=1%`, `0.45x` rinse-off).

> *Disclaimer: Automated INCI scoring provides educational cosmetic-labeling heuristics, not medical, obstetric, or dermatological advice.*

## Head-to-Head Audited Scores (6 Viral Benchmarks)

| Product | INCI Count | Pore Safety | Fungal Acne (*Malassezia*) | Preg / Sens | Key Flagged Triggers |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Beauty of Joseon Relief Sun Original SPF 50+** | - | 75 | 17 | 76 / 97 | Pore: `Algae Extract`; FA: `Polyglyceryl-3 Methylglucose Distearate`, `Sodium Stearoyl Glutamate` |
| **Beauty of Joseon Relief Sun Aqua-Fresh SPF 50+** | - | 94 | 38 | 40 / 100 | FA: `Polyglyceryl-3 Distearate`, `Glyceryl Stearate`, `Hydrogenated Lecithin` |
| **CeraVe Moisturizing Cream** | 24 | 66 (Watchlist) | 79 (Trigger Alert) | 100 / 96 | Pore: `Cetearyl Alcohol`, `Cetyl Alcohol`; FA: `Sodium Lauroyl Lactylate`, `Caprylic/Capric Triglyceride` |
| **Vanicream Daily Facial Moisturizer** | 19 | 94 (Passed) | 45 (Trigger Alert) | 100 / 100 | FA: `Polyglyceryl-2 Stearate`, `Glyceryl Stearate`, `Hydrogenated Lecithin` |
| **Rhode Glazing Milk** | 38 | 89 (Passed) | 0 (Trigger Alert) | 100 / 97 | FA: `Polyglyceryl-3 Oleate`, `Polyglyceryl-10 Mono/Dioleate`, `Oleic Acid` |
| **COSRX Advanced Snail 96 Mucin Essence** | 12 | 97 (Passed) | 100 (Passed) | 100 / 99 | None (0 pore triggers, 0 FA triggers) |

## Key Takeaways for Acne-Prone Shoppers

1. **Beauty of Joseon Relief Sun Original vs Aqua-Fresh**: Switching to Aqua-Fresh lifts pore safety sharply (`75` to `94`) and nudges fungal acne safety up (`17` to `38`), but chemical UV filters push the pregnancy score down (`76` to `40`). Review the full [BOJ Relief Sun audit](https://noncomedogenicchecker.com/examples/beauty-of-joseon-relief-sun/) and compare [non-comedogenic sunscreens](https://noncomedogenicchecker.com/best/non-comedogenic-sunscreens/).
2. **CeraVe Moisturizing Cream vs Vanicream Daily**: Vanicream Daily wins clearly on classic pore safety (`94` vs `66`), whereas CeraVe Moisturizing Cream scores higher on *Malassezia* screening (`79` vs `45`) because Vanicream uses mid-formula stearate emulsifiers. Open both [CeraVe Moisturizing Cream](https://noncomedogenicchecker.com/examples/cerave-moisturizing-cream/) and [Vanicream Daily Facial Moisturizer](https://noncomedogenicchecker.com/examples/vanicream-daily-facial-moisturizer/).
3. **Rhode Glazing Milk vs COSRX Snail 96**: Rhode Glazing Milk clears classic pore safety (`89`) yet collapses to **`0/100`** on fungal acne screening due to oleic acid and polyglyceryl oleates. COSRX Snail 96 stays minimalist with `12` ingredients and **`0` pore / `0` FA triggers** (`97 / 100 / 100 / 99`). Inspect [Rhode Glazing Milk](https://noncomedogenicchecker.com/examples/rhode-glazing-milk/) and run custom matchups in the [Formula Comparison Tool](https://noncomedogenicchecker.com/compare/).

## High-Intent PoreLab Checkers & Guides

- [PoreLab Free 4-Mode INCI Checker](https://noncomedogenicchecker.com/)
- [Pore-Clogging Ingredients Checker](https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/)
- [Fungal Acne (*Malassezia*) Checker](https://noncomedogenicchecker.com/fungal-acne-checker/)
- [Pregnancy-Safe Skincare Checker](https://noncomedogenicchecker.com/pregnancy-safe-skincare-checker/)
- [Skincare Dupes Finder](https://noncomedogenicchecker.com/dupes/)
- [Ingredient Conflict Checker](https://noncomedogenicchecker.com/conflict-checker/)
- [Haircare Pore-Clogging Checker](https://noncomedogenicchecker.com/haircare-pore-clogging-checker/)
- [Fungal-Acne-Safe Makeup Picks](https://noncomedogenicchecker.com/best/fungal-acne-safe-makeup/)
- [Complete 0-5 Comedogenic Ratings Chart](https://noncomedogenicchecker.com/guides/complete-comedogenic-ratings-chart/)
- [How to Read the INCI 1% Line](https://noncomedogenicchecker.com/guides/how-to-read-inci-1-percent-line/)
- [Top 100 Skincare Comedogenic Audit (2026)](https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/)
- [Sodium Chloride (5/5) Ingredient Profile](https://noncomedogenicchecker.com/ingredients/sodium-chloride/)

## Reproducible Open Packages & Archives

- [npm: porelab-inci-mcp-server](https://www.npmjs.com/package/porelab-inci-mcp-server)
- [Go module on pkg.go.dev (v1.3.0)](https://pkg.go.dev/github.com/victorjones2027/inci-comedogenic-parser@v1.3.0)
- [Zenodo Open Dataset Archive (DOI 10.5281/zenodo.25742538)](https://zenodo.org/records/25742538)
- [Glama MCP Server Directory (Rated B)](https://glama.ai/mcp/servers/victorjones2027/inci-comedogenic-parser)
- [GitHub Pages Mirror: Viral Skincare Audits 2026](https://victorjones2027.github.io/inci-comedogenic-parser/viral-skincare-audits-2026.html)
