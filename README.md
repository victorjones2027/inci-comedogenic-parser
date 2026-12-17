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

## License

MIT © Victor Jones
