# Open Dataset (2026)

Two pure-ASCII, MIT-licensed CSV datasets ship in the repository's `data/` directory and as release assets on [GitHub Releases](https://github.com/victorjones2027/inci-comedogenic-parser/releases).

## 1. INCI Reference Rules (`inci-comedogenic-fungal-acne-reference-2026.csv`)

- **Rows:** 913 lines (header + **912 canonical INCI rules**, 863 mapped aliases)
- **Risk coverage:**
  - High comedogenic rating (3-5): **69**
  - Moderate-to-high comedogenic flagged (rating >= 2): **120**
  - Malassezia / fungal-acne triggers (yes or caution): **219**
  - Pregnancy safety flags (caution or avoid): **58**
  - Barrier irritant flags (level >= 2): **71**

### Schema

| Column | Type | Description |
| :--- | :--- | :--- |
| `inci_name` | string | Canonical INCI cosmetic ingredient name |
| `aliases` | string | Semicolon-delimited common names and botanical synonyms |
| `functional_role` | string | Formulation role (Emollient, Humectant, Surfactant, etc.) |
| `comedogenic_rating` | integer | 0-5 pore-clogging scale (Fulton / consensus) |
| `comedogenic_tier` | string | `High (3-5)`, `Moderate (2)`, `Low (1)`, or `None (0)` |
| `fungal_acne_trigger` | string | `yes`, `caution`, or `no` (Malassezia lipid metabolism) |
| `pregnancy_safety` | string | `safe`, `caution`, or `avoid` |
| `irritant_level` | integer | 0-3 barrier irritation / sensitization potential |
| `mechanism_or_rationale` | string | Concise cosmetic chemistry mechanism and rationale |
| `reference_url` | string | Direct dossier, guide, or interactive checker URL on PoreLab |

## 2. Top 100 Bestseller Audit (`porelab-top100-inci-audit-2026.csv`)

- **Rows:** 101 lines (header + **100 bestselling skincare, SPF, and makeup formulas**)
- **Headline findings:**
  - Only **9/100** formulas cleared all four screening modes simultaneously.
  - **88%** triggered at least one Malassezia / fungal-acne rule.
  - **29** formulas showed a sharp contradiction: pore-clogging score >= 80 yet fungal-acne score < 70.
  - **60/100** average sunscreen pregnancy safety score.

### Frequent Triggers Across the 100 Audited Formulas

- Pore-clogging: `Sodium Chloride` (7), `Isopropyl Palmitate` (5), `Cetearyl Alcohol` (4)
- Fungal acne (Malassezia): `Caprylic/Capric Triglyceride` (18), `Sodium Lauroyl Lactylate` (14), `Stearic Acid` (12), `Glyceryl Stearate` (11)

## Interactive Exploration & Citation

- Full interactive report and charts: [noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/](https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/)
- Core 4-mode INCI analyzer: [noncomedogenicchecker.com](https://noncomedogenicchecker.com/)
- Methodology guide: [How to Read the INCI 1% Line](https://noncomedogenicchecker.com/guides/how-to-read-inci-1-percent-line/)
- Source repository: [victorjones2027/inci-comedogenic-parser](https://github.com/victorjones2027/inci-comedogenic-parser)

```bibtex
@dataset{porelab_inci_2026,
  author  = {Jones, Victor and PoreLab},
  title   = {PoreLab Cosmetic INCI Comedogenic and Fungal-Acne Reference Dataset (2026)},
  year    = {2026},
  version = {1.1.0},
  license = {MIT},
  url     = {https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/}
}
```

## Disclaimer

Educational cosmetic-labeling data only, not medical or dermatological advice.
