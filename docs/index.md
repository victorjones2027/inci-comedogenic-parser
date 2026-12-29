# inci-comedogenic-parser

Zero-dependency JavaScript (ESM) utility for parsing cosmetic **INCI (International Nomenclature of Cosmetic Ingredients)** labels, estimating the **1% formulation threshold line**, and running heuristic **non-comedogenic, fungal-acne (Malassezia), and pregnancy safety** checks.

Built and maintained by [PoreLab](https://noncomedogenicchecker.com/) (MIT license).

## Key Features

- Splits raw INCI ingredient strings while protecting parentheticals, botanical Latin names, and slash-joined copolymers.
- Detects FDA and EU **1% threshold markers** such as `Phenoxyethanol`, `Xanthan Gum`, `Carbomer`, and `Sodium Hyaluronate`.
- Applies three concentration zones:
  - **Top 5 Core (`1.25x`)**: Dominant base before the 1% line.
  - **Mid Formula (`0.70x`)**: Secondary functional ingredients above 1%.
  - **Trace <=1% (`0.22x`)**: Ingredients at or after the detected 1% marker.
  - **Rinse-off scaling (`0.45x`)**: Adjustment for cleansers and shampoos.
- Flags emulsifier synergy pairs (for example `Cetearyl Alcohol + Ceteareth-20`) and pregnancy watchlist actives.

## Quick Usage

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

Requires Node.js 18+ with zero external dependencies:

```bash
npm test
```

## Live Tools & Research (PoreLab)

- [PoreLab 4-Mode INCI Checker](https://noncomedogenicchecker.com/) - Free browser-local analyzer with 912 canonical rules and 863 aliases.
- [Pore-Clogging Ingredients Checker](https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/) - Searchable 0-5 comedogenic scale directory.
- [Fungal Acne (Malassezia) Checker](https://noncomedogenicchecker.com/fungal-acne-checker/) - Esters, fatty acids, polysorbates, and oils screener.
- [How to Read the INCI 1% Line](https://noncomedogenicchecker.com/guides/how-to-read-inci-1-percent-line/) - Methodology and labeling regulations guide.
- [Top 100 Skincare Comedogenic Audit (2026)](https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/) - Full benchmark charts and downloadable CSV.
- [Embeddable Widget Configurator](https://noncomedogenicchecker.com/embed/) - Zero-login iframe checker for clinics, blogs, and docs.

## Disclaimer

This library and its documentation provide educational cosmetic INCI parsing heuristics, not medical or dermatological advice.

## License

MIT (c) 2026 Victor Jones / PoreLab.
