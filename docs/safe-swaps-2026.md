# 2026 Safe Swaps Audit: 14 Official Sunscreen, Makeup & Haircare Labels

To evaluate strict zero-comedogenic / zero-*Malassezia* alternatives beyond moisturizers, we scored 14 official product labels (DailyMed/NIH Drug Facts, Ulta, DermyDoc, and INCIDecoder captures) using our deterministic **912-rule INCI parser** (863 aliases) with FDA/EU **1%-line positional weighting** (`1.25x` Top-5 core, `0.70x` mid-formula, `0.22x` trace <=1%, and `0.45x` rinse-off adjustment).

## Summary

- **6 / 14** official labels cleared strict **0/0** (zero comedogenic triggers and zero *Malassezia* triggers).
- **4 / 14** qualified as **Tier 2** (zero pore triggers, high fungal-acne scores 82-89 with a single flagged ester/surfactant).
- **4 / 14** were **Rejected** because of **Sodium Chloride** (comedogenic rating 5) or multiple fungal-acne triggers.

## Full 14-Product Official INCI Benchmark

| Product | Category | Pore | FA | Preg | Sens | Tier & Key Note |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| Alima Pure Satin Matte Foundation | Makeup | 100 | 100 | 100 | 100 | Tier 1 (0/0 verified) |
| bareMinerals Original Loose Powder SPF 15 | Makeup | 97 | 100 | 100 | 85 | Tier 1 (0/0 verified) |
| Skin Aqua UV Super Moisture Milk SPF 50+ PA++++ | Sunscreen | 97 | 100 | 64 | 94 | Tier 1 (0/0 verified) |
| Nivea Sun Protect Super Water Gel SPF 50 PA+++ | Sunscreen | 99 | 100 | 40 | 62 | Tier 1 (0/0 verified) |
| Banana Boat Light As Air Sunscreen Lotion SPF 50 | Sunscreen | 95 | 100 | 40 | 39 | Tier 1 (0/0 verified) |
| Pantene Sheer Volume Shampoo (rinse-off) | Haircare | 87 | 100 | 92 | 53 | Tier 1 (0/0 verified) |
| EltaMD UV Clear Broad-Spectrum SPF 46 (Untinted) | Sunscreen | 97 | 87 | 88 | 91 | Tier 2 (Oleth-3 Phosphate) |
| DRMTLGY Broad Spectrum SPF 45 | Sunscreen | 98 | 82 | 88 | 91 | Tier 2 (Oleth-3 Phosphate) |
| Vanicream Free & Clear Shampoo (rinse-off) | Haircare | 96 | 89 | 100 | 99 | Tier 2 (Sucrose Cocoate) |
| SEEN Shampoo Fragrance Free (rinse-off) | Haircare | 97 | 89 | 100 | 99 | Tier 2 (Glycol Distearate) |
| Fenty Pro Filt'r Soft Matte Foundation | Makeup | 87 | 100 | 88 | 79 | Rejected (Sodium Chloride, 5) |
| Catrice HD Liquid Coverage Foundation | Makeup | 67 | 100 | 88 | 77 | Rejected (Sodium Chloride, 5) |
| Neutrogena T/Sal Therapeutic Shampoo (rinse-off) | Haircare | 78 | 100 | 95 | 78 | Rejected (Sodium Chloride, 5) |
| CoTZ Sensitive SPF 40 Mineral Sunscreen | Sunscreen | 54 | 35 | 100 | 84 | Rejected (Sodium Chloride + 5 FA) |

## Interactive Checkers & Open Links

- [PoreLab Free 4-Mode INCI Checker](https://noncomedogenicchecker.com/)
- [Fungal Acne (Malassezia) Checker](https://noncomedogenicchecker.com/fungal-acne-checker/)
- [Pore-Clogging Ingredients Checker](https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/)
- [Pregnancy-Safe Skincare Checker](https://noncomedogenicchecker.com/pregnancy-safe-skincare-checker/)
- [Sensitive Skin Checker](https://noncomedogenicchecker.com/sensitive-skin-checker/)
- [Formula Comparison Tool](https://noncomedogenicchecker.com/compare/)
- [Skincare Dupes Finder](https://noncomedogenicchecker.com/dupes/)
- [Best Fungal-Acne-Safe Skincare](https://noncomedogenicchecker.com/best/fungal-acne-safe-skincare/)
- [INCI 1%-Line Methodology Guide](https://noncomedogenicchecker.com/guides/how-to-read-inci-1-percent-line/)
- [2026 Top 100 Skincare Comedogenic Audit](https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/)
- [Zenodo Dataset Archive (DOI 10.5281/zenodo.25742538)](https://zenodo.org/records/25742538)
- [Glama MCP Server Listing (Rated B)](https://glama.ai/mcp/servers/victorjones2027/inci-comedogenic-parser)

*Disclaimer: Educational cosmetic-labeling heuristics derived from published ingredient rules, not medical or dermatological advice.*
