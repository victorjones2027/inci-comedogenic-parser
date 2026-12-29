# Safe Swaps INCI Benchmark (2026)

This benchmark evaluates **14 widely available sunscreen, makeup, and haircare formulas** using their published full INCI ingredient lists against **912 canonical PoreLab rules** and FDA/EU **1%-line positional weighting** (`1.25x` Top-5 core, `0.70x` mid-formula, `0.22x` trace <=1%, and `0.45x` rinse-off scaling for shampoos).

Explore interactive tools and guides:
- [PoreLab 4-Mode INCI Checker](https://noncomedogenicchecker.com/)
- [Pore-Clogging Ingredients Checker](https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/)
- [Fungal Acne (Malassezia) Checker](https://noncomedogenicchecker.com/fungal-acne-checker/)
- [Sodium Chloride Comedogenic Analysis](https://noncomedogenicchecker.com/ingredients/sodium-chloride/)
- [Polysorbate 20 Fungal Acne Guide](https://noncomedogenicchecker.com/ingredients/polysorbate-20/)
- [Best Non-Comedogenic Sunscreens](https://noncomedogenicchecker.com/best/non-comedogenic-sunscreens/)
- [Best Fungal Acne-Safe Makeup](https://noncomedogenicchecker.com/best/fungal-acne-safe-makeup/)
- [Haircare Pore-Clogging Checker](https://noncomedogenicchecker.com/haircare-pore-clogging-checker/)

## Classification Criteria

- **Tier 1 (`0/0`)**: Zero flagged comedogenic triggers (rating >= 2) and zero *Malassezia* (fungal-acne) triggers.
- **Tier 2 (`High-Score, No High-Pore`)**: Both comedogenic and fungal-acne scores >= 80, with zero high-comedogenic (rating >= 3) triggers.
- **Rejected**: Contains at least one rating-5 pore-clogging trigger (e.g., `Sodium Chloride`) or multiple *Malassezia* triggers pulling category score below 80.

## 1. Sunscreens (Leave-On, 6 Tested)

| Product | Tier | Pore | Fungal Acne | Pregnancy | Sensitive | Flagged Triggers |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Rohto Skin Aqua UV Super Moisture Milk SPF 50+ PA++++ | Tier 1 (0/0) | 97 | 100 | 64 | 94 | None |
| Nivea Sun Protect Super Water Gel SPF 50 PA+++ | Tier 1 (0/0) | 99 | 100 | 40 | 62 | None |
| Banana Boat Light As Air Sunscreen Lotion SPF 50 | Tier 1 (0/0) | 95 | 100 | 40 | 39 | None |
| EltaMD UV Clear Broad-Spectrum SPF 46 (Untinted) | Tier 2 | 97 | 87 | 88 | 91 | FA: `Oleth-3 Phosphate` |
| DRMTLGY Broad Spectrum SPF 45 | Tier 2 | 98 | 82 | 88 | 91 | FA: `Oleth-3 Phosphate` |
| CoTZ Sensitive SPF 40 Mineral Sunscreen | Rejected | 54 | 35 | 100 | 84 | Pore: `Sodium Chloride` (5); FA: `Polysorbate 20`, `PEG-30 Dipolyhydroxystearate`, `Polyglyceryl-4 Isostearate`, `Polyhydroxystearic Acid`, `Ascorbyl Tetraisopalmitate` |

*Takeaway:* Zero pore/FA triggers do not automatically mean high pregnancy or barrier-sensitivity scores. Chemical UV filters (`Ethylhexyl Methoxycinnamate`, `Avobenzone`, `Homosalate`, `Octocrylene`) reduce pregnancy scores even when oil/ester triggers are absent.

## 2. Makeup Foundations (Leave-On, 4 Tested)

| Product | Tier | Pore | Fungal Acne | Pregnancy | Sensitive | Flagged Triggers |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Alima Pure Satin Matte Foundation | Tier 1 (0/0) | 100 | 100 | 100 | 100 | None |
| bareMinerals Original Loose Powder Foundation SPF 15 | Tier 1 (0/0) | 97 | 100 | 100 | 85 | None |
| Fenty Beauty Pro Filt'r Soft Matte Longwear Foundation | Rejected | 87 | 100 | 88 | 79 | Pore: `Sodium Chloride` (5) |
| Catrice HD Liquid Coverage Foundation | Rejected | 67 | 100 | 88 | 77 | Pore: `Sodium Chloride` (5) |

*Takeaway:* Minimalist mineral powders (`Mica`, `Titanium Dioxide`, `Zinc Oxide`, `Iron Oxides`) consistently achieve 0/0 status. By contrast, many long-wear liquid silicone foundations rely on `Sodium Chloride` as a water-in-silicone emulsion stabilizer, which triggers rating-5 flags in classic acne-clinic comedogenic tables.

## 3. Haircare Shampoos (Rinse-Off `0.45x`, 4 Tested)

| Product | Tier | Pore | Fungal Acne | Pregnancy | Sensitive | Flagged Triggers |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Pantene Sheer Volume Shampoo | Tier 1 (0/0) | 87 | 100 | 92 | 53 | None |
| Vanicream Free & Clear Shampoo | Tier 2 | 96 | 89 | 100 | 99 | FA: `Sucrose Cocoate` |
| SEEN Shampoo (Fragrance Free) | Tier 2 | 97 | 89 | 100 | 99 | FA: `Glycol Distearate` |
| Neutrogena T/Sal Therapeutic Shampoo (3% Salicylic Acid) | Rejected | 78 | 100 | 95 | 78 | Pore: `Sodium Chloride` (5) |

*Takeaway:* Rinse-off scaling (`0.45x`) softens penalties because contact time is brief. Fragrance-free gentle shampoos (`Vanicream`, `SEEN`) score 99/100 for barrier sensitivity while carrying only one mild FA-flagged surfactant/pearlizer.

## Reproduce Locally

All scores were computed with `analyzer.js` against published official Drug Facts / EU / INCIDecoder labels (snapshot date: `2026-12-29`). Raw machine-readable output is referenced alongside the [2026 Top 100 Skincare Comedogenic Audit](https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/).

## Disclaimer

Educational cosmetic-labeling heuristics only, not medical, obstetric, or dermatological advice.
