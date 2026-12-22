# inci-comedogenic-parser

Zero-dependency JavaScript (ESM) utility for parsing cosmetic **INCI (International Nomenclature of Cosmetic Ingredients)** labels, estimating the **1% formulation threshold line**, and running heuristic **non-comedogenic, fungal-acne (Malassezia), and pregnancy safety** checks.

Built and maintained by [**PoreLab**](https://noncomedogenicchecker.com/) — try the full free web app with **436+ canonical INCI rules**, **700+ aliases**, **emulsifier synergy checks**, and **AI bottle label photo OCR** at [noncomedogenicchecker.com](https://noncomedogenicchecker.com/).

## Why Positional 1%-Line Weighting Matters

Most naive skincare checkers treat a comedogenic oil at **#2 (core base)** identically to the same oil at **#18 (below 1% trace)**. Under FDA and EU cosmetic labeling rules, ingredients present at **1% or less** may be listed in any order after the 1% threshold marker (such as `Phenoxyethanol`, `Xanthan Gum`, `Carbomer`, or `Sodium Hyaluronate`).

`inci-comedogenic-parser` models three concentration zones:
- **Top 5 Core (`1.25x`)**: Dominant formula base before the 1% line
- **Mid Formula (`0.70x`)**: Secondary functional ingredients above 1%
- **Trace <=1% (`0.22x`)**: Ingredients at or after the detected 1% marker (always overrides Top-5 on short formulas)
- **Rinse-off scaling (`0.45x`)**: Optional wash-off adjustment for cleansers and shampoos

## Usage

```js
import { parseInci, analyzeInci } from './index.js';

const formula =
  'Ingredients: Aqua/Water/Eau, Glycerin, Cetearyl Alcohol, Ceteareth-20, Phenoxyethanol, Ethylhexyl Palmitate';

const tokens = parseInci(formula);
const result = analyzeInci(formula, { productType: 'leave-on' });

console.log({
  score: result.comedogenicScore,
  onePercentLine: result.onePercentLine,
  synergyDetected: result.synergyDetected,
  fungalTriggers: result.fungalTriggers
});
```

## Run Tests

Requires Node.js 18+ (zero external dependencies):

```bash
npm test
```

## Live Online Tools (Powered by PoreLab)

- [Non-Comedogenic & Skincare Ingredient Checker](https://noncomedogenicchecker.com/) — Full 436+ INCI database & 4-mode analyzer
- [Pore-Clogging Ingredients Checker & Directory](https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/) — Searchable 0–5 comedogenic scale table
- [Fungal Acne (Malassezia) Checker](https://noncomedogenicchecker.com/fungal-acne-checker/) — Esters, fatty acids, polysorbates & oils screener
- [How to Read the INCI 1% Line Guide](https://noncomedogenicchecker.com/guides/how-to-read-inci-1-percent-line/) — Methodology & limitations

## Disclaimer

This library is an educational cosmetic INCI parsing heuristic, not medical or dermatological advice.

## Publications & References

### Core Tools (PoreLab)
- [Non-Comedogenic & 4-Mode INCI Checker](https://noncomedogenicchecker.com/)
- [Side-by-Side Formula Comparison Tool](https://noncomedogenicchecker.com/compare/)
- [Safer Skincare Dupe Finder](https://noncomedogenicchecker.com/dupes/)
- [Active Ingredient Conflict Checker](https://noncomedogenicchecker.com/conflict-checker/)
- [Top 100 Audited Skincare Bestsellers](https://noncomedogenicchecker.com/best/)
- [INCI Ingredient Dossiers](https://noncomedogenicchecker.com/ingredients/)

### Technical Articles & Public Profiles
- [GitHub Gist: inci-1-percent-parser.js](https://gist.github.com/victorjones2027/e4e38a06f227037fba4cbbb468293423)
- [DEV Community: Parsing Cosmetic INCI Labels in JavaScript](https://dev.to/victorjones2027/parsing-cosmetic-inci-labels-in-javascript-handling-the-1-rule-slash-copolymers-emulsifier-2c07)
- [DEV Community: We Audited 32 Viral Skincare, SPF & Makeup Formulas](https://dev.to/victorjones2027/we-audited-32-viral-skincare-spf-makeup-formulas-with-551-inci-rules-only-3-passed-all-4-modes-4kld)
- [Hashnode: Beyond 0–5 Pore Ratings (Malassezia & Pregnancy Rules)](https://victorjones2027.hashnode.dev/beyond-0-5-pore-ratings-engineering-fungal-acne-pregnancy-safe-inci-rules-in-javascript)
- [Substack: We Audited 100 Viral Skincare Bestsellers Across 4 Safety Modes](https://victorjones828097.substack.com/p/we-audited-100-viral-skincare-bestsellers)
- [WordPress: How 1%-Line Positional Weighting Changes Non-Comedogenic & Fungal Acne Scores](https://noncomedogenicchecker.wordpress.com/2026/12/22/how-1-line-positional-weighting-changes-non-comedogenic-fungal-acne-scores-2026-audit/)
- [Blogger: 2026 Non-Comedogenic & Fungal Acne Guide](https://porelab-inci.blogspot.com/2026/12/2026-non-comedogenic-fungal-acne-guide.html)
- [Google Sites: PoreLab 2026 INCI Reference](https://sites.google.com/view/porelab-inci-reference-2026)
- [GitBook: PoreLab INCI Methodology](https://porelab.gitbook.io/porelab-docs/porelab-inci-methodology)
- [Linktree: @porelab](https://linktr.ee/porelab)
- [Pinterest Business: @porelab2026](https://www.pinterest.com/porelab2026/)
- [Twelve Tools: PoreLab](https://twelve.tools/noncomedogenicchecker)
- [Fazier: PoreLab](https://fazier.com/launches/porelab)
- [PeerPush: PoreLab](https://peerpush.com/p/porelab)
- [Indie Hackers: PoreLab](https://www.indiehackers.com/product/porelab)

## License

MIT © Victor Jones
