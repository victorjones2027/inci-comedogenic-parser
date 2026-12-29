# inci-comedogenic-parser

[![inci-comedogenic-parser MCP server](https://glama.ai/mcp/servers/victorjones2027/inci-comedogenic-parser/badges/score.svg)](https://glama.ai/mcp/servers/victorjones2027/inci-comedogenic-parser)

Zero-dependency JavaScript (ESM) utility for parsing cosmetic **INCI (International Nomenclature of Cosmetic Ingredients)** labels, estimating the **1% formulation threshold line**, and running heuristic **non-comedogenic, fungal-acne (Malassezia), and pregnancy safety** checks.

Built and maintained by [**PoreLab**](https://noncomedogenicchecker.com/) - try the full free web app with **912 canonical INCI rules**, **863 aliases**, **emulsifier synergy checks**, and **AI bottle label photo OCR** at [noncomedogenicchecker.com](https://noncomedogenicchecker.com/).

## Open Datasets (MIT)

Two pure-ASCII, MIT-licensed CSV datasets are included in [`data/`](./data/) and attached to the `v1.0.0` release:

- **`data/inci-comedogenic-fungal-acne-reference-2026.csv`** (913 lines: header + **912 canonical INCI rules**)
  - Columns: `inci_name`, `aliases`, `functional_role`, `comedogenic_rating`, `comedogenic_tier`, `fungal_acne_trigger`, `pregnancy_safety`, `irritant_level`, `mechanism_or_rationale`, `reference_url`.
  - Coverage: 69 high-comedogenic (rating 3-5), 120 comedogenic flagged (rating >= 2), 219 Malassezia / fungal-acne triggers, 58 pregnancy flags, 71 barrier irritant flags.
- **`data/porelab-top100-inci-audit-2026.csv`** (101 lines: header + **100 bestselling skincare, SPF, and makeup formulas**)
  - Columns: `rank`, `id`, `product_name`, `category`, `product_type`, `inci_count`, `pore_score`, `pore_status`, `fungal_score`, `fungal_status`, `pregnancy_score`, `pregnancy_status`, `sensitive_score`, `sensitive_status`, `top_pore_triggers`, `top_fungal_triggers`, `audit_url`.
  - Headline findings: **9/100** clear all 4 modes, **88%** trigger a Malassezia marker, **29** score Pore >= 80 yet FA < 70, **60/100** avg SPF pregnancy score.

Explore the full benchmark and charts at [noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/](https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/).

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

## Local MCP Server (Node.js 18+, Zero Dependencies)

A zero-dependency local **Model Context Protocol (MCP)** server (stdio JSON-RPC 2.0) embedding all **912 canonical INCI rules** lives in [`mcp-server/`](./mcp-server/).

Exposed MCP tools:
- `check_inci_list`: 1%-line weighted 4-mode scoring (`comedogenic`, `fungal_acne`, `pregnancy`, `sensitive`) with synergy alerts and PoreLab deep links.
- `lookup_ingredient`: single canonical INCI or alias lookup with full risk profile and reference URL.
- `list_high_risk_triggers`: filter high-risk triggers by `comedogenic`, `fungal_acne`, or `pregnancy`.

```bash
node ./mcp-server/src/server.js
cd mcp-server && npm test
```

## Run Tests

Requires Node.js 18+ (zero external dependencies):

```bash
npm test
```

## Live Online Tools (Powered by PoreLab)

- [Non-Comedogenic & Skincare Ingredient Checker](https://noncomedogenicchecker.com/) - Full 912-rule INCI database & 4-mode analyzer
- [Pore-Clogging Ingredients Checker & Directory](https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/) - Searchable 0-5 comedogenic scale table
- [Fungal Acne (Malassezia) Checker](https://noncomedogenicchecker.com/fungal-acne-checker/) - Esters, fatty acids, polysorbates & oils screener
- [How to Read the INCI 1% Line Guide](https://noncomedogenicchecker.com/guides/how-to-read-inci-1-percent-line/) - Methodology & limitations
- [Top 100 Skincare Comedogenic Audit (2026)](https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/) - Benchmark report & open CSV
- [Embeddable INCI Checker Widget](https://noncomedogenicchecker.com/embed/) - Zero-login iframe configurator for blogs & docs

## Disclaimer

This library and its accompanying datasets are educational cosmetic INCI parsing heuristics, not medical or dermatological advice.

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
- [Hashnode: Beyond 0-5 Pore Ratings (Malassezia & Pregnancy Rules)](https://victorjones2027.hashnode.dev/beyond-0-5-pore-ratings-engineering-fungal-acne-pregnancy-safe-inci-rules-in-javascript)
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

## Glama MCP Server Listing

[![inci-comedogenic-parser MCP server](https://glama.ai/mcp/servers/victorjones2027/inci-comedogenic-parser/badges/score.svg)](https://glama.ai/mcp/servers/victorjones2027/inci-comedogenic-parser)

You can also view this server on [Glama](https://glama.ai/mcp/servers/victorjones2027/inci-comedogenic-parser) to:

- browse the server's tools and check its quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

## License

MIT (c) 2026 Victor Jones
