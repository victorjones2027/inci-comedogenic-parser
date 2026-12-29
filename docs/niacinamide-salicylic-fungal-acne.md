# Niacinamide & Salicylic Acid: Fungal Acne (*Malassezia*) & Comedogenic Audit (2026)

A frequent point of confusion in acne-prone skincare is separating pure active molecules from the base vehicle surrounding them. Using PoreLab's open MIT-licensed engine (**912 canonical INCI rules**, **863 aliases**, **219 *Malassezia* lipid flags**, **58 pregnancy-flagged rules**), this reference isolates **Niacinamide** and **Salicylic Acid** and explains how base emulsifiers drive unexpected breakouts.

> *Disclaimer: Automated INCI scoring reports educational cosmetic-labeling heuristics, not medical, obstetric, or dermatological advice.*

## Pure Active Molecule Scores

| Active Ingredient | Comedogenic (0-5) | *Malassezia* / Fungal Acne | Pregnancy Mode | Baseline Irritant Level |
| :--- | :---: | :---: | :---: | :---: |
| **Niacinamide** (Vitamin B3) | `0 / 5` | Safe (no C11-C24 lipid chain) | Safe | `0 / 3` |
| **Salicylic Acid** (BHA) | `0 / 5` | Safe (no C11-C24 lipid chain) | Caution (bypasses 1%-line trace discount) | `1 / 3` |

## 1. Is Niacinamide Fungal-Acne Safe and Non-Comedogenic?

Pure **Niacinamide** passes every screening mode in our 912-rule database: **`0/5` comedogenic**, **zero *Malassezia* trigger**, **pregnancy safe**, and **`0/3` baseline irritation**. Because it is a water-soluble vitamin with no fatty-acid ester backbone, *Malassezia* yeast cannot metabolize it.

When a niacinamide serum still correlates with closed comedones or fungal-acne flares, the culprit is almost always the formula around it:

- Concentrations above `10%` flushing reactive barriers.
- Hidden mid-formula esters or fatty alcohols (for example `Caprylic/Capric Triglyceride`, `Glyceryl Stearate`, `Sodium Lauroyl Lactylate`, or `Cetearyl Alcohol`).

Paste any full bottle label into the [Fungal Acne Checker](https://noncomedogenicchecker.com/fungal-acne-checker/) or the [Pore-Clogging Ingredients Checker](https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/) before blaming the active itself.

## 2. Is Salicylic Acid Safe for Fungal Acne and Pregnancy?

Pure **Salicylic Acid** (BHA) scores **`0/5` comedogenic** and **zero *Malassezia* trigger**, making it a staple oil-soluble pore-clearing acid. Two practical caveats still apply:

1. **Pregnancy caution (bypasses 1%-line trace down-weighting)**: low-strength OTC washes or small-area spot treatments up to `2%` are often cleared by clinicians, whereas high-strength peels or large-area leave-ons are generally discouraged. Always confirm prenatal swaps with an OB/GYN and review the [Pregnancy-Safe Skincare Checker](https://noncomedogenicchecker.com/pregnancy-safe-skincare-checker/).
2. **Barrier irritation (`1/3`)**: leave-on products at `>=2%` can sting or over-strip compromised barriers when stacked alongside retinoids or strong exfoliants. Screen layering pairs in the [Ingredient Conflict Checker](https://noncomedogenicchecker.com/conflict-checker/).

## Related Checks, Guides & Ingredient References

- [PoreLab Free 4-Mode INCI Checker](https://noncomedogenicchecker.com/)
- [Formula Side-by-Side Comparison Tool](https://noncomedogenicchecker.com/compare/)
- [Skincare Dupes Finder](https://noncomedogenicchecker.com/dupes/)
- [Top 100 Skincare Comedogenic Audit (2026)](https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/)
- [Complete 0-5 Comedogenic Ratings Chart](https://noncomedogenicchecker.com/guides/complete-comedogenic-ratings-chart/)
- [How to Read the INCI 1% Line](https://noncomedogenicchecker.com/guides/how-to-read-inci-1-percent-line/)
- [Non-Comedogenic Sunscreens Picks](https://noncomedogenicchecker.com/best/non-comedogenic-sunscreens/)
- [Fungal-Acne-Safe Makeup Picks](https://noncomedogenicchecker.com/best/fungal-acne-safe-makeup/)
- [Haircare Pore-Clogging Checker](https://noncomedogenicchecker.com/haircare-pore-clogging-checker/)
- [Oleic Acid Ingredient Profile](https://noncomedogenicchecker.com/ingredients/oleic-acid/)
- [Sodium Chloride (5/5) Ingredient Profile](https://noncomedogenicchecker.com/ingredients/sodium-chloride/)

## Reproducible Open Packages & Archives

- [npm: porelab-inci-mcp-server](https://www.npmjs.com/package/porelab-inci-mcp-server)
- [Go module on pkg.go.dev (v1.3.0)](https://pkg.go.dev/github.com/victorjones2027/inci-comedogenic-parser@v1.3.0)
- [Zenodo Open Dataset Archive (DOI 10.5281/zenodo.25742538)](https://zenodo.org/records/25742538)
- [Glama MCP Server Directory (Rated B)](https://glama.ai/mcp/servers/victorjones2027/inci-comedogenic-parser)
- [GitHub Pages Mirror: Fungal Acne Esters 2026](https://victorjones2027.github.io/inci-comedogenic-parser/fungal-acne-esters.html)
