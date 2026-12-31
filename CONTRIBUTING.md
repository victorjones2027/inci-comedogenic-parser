# Contributing to inci-comedogenic-parser

Thank you for helping improve **PoreLab's `inci-comedogenic-parser`** — an MIT-licensed, zero-dependency cosmetic ingredient (INCI) parser, MCP server, Go library, and open empirical dataset.

## Ways to Contribute

1. **Ingredient Rules & Synonyms (`data/inci-rules-912.csv`)**
   - Cite verifiable cosmetic chemistry references (CosIng, CIR, EU Annexes, peer-reviewed comedogenicity or *Malassezia* lipid-metabolism studies) when proposing new INCI entries, alias mappings, or risk-tier updates.
   - Keep entries strictly focused on **educational cosmetic-labeling heuristics** (non-clinical; never add medical diagnosis or treatment claims).
2. **Parser & Runtime Fixes (JavaScript / Go / MCP / Open WebUI)**
   - Keep the core parser zero-dependency and deterministic across runtimes.
   - Add or update unit tests before opening a Pull Request:
     - JavaScript: `node --test index.test.js`
     - Go: `go test ./...`
     - Python (Open WebUI tool): `python3 -m unittest examples/open-webui-tool/test_porelab_inci_tool.py`
3. **Documentation & Benchmarks (`docs/`)**
   - Use plain, reproducible examples with exact INCI strings and expected output scores.

## Pull Request Process

1. Fork the repository and create a topic branch from `main`.
2. Make focused, minimal commits with clear messages.
3. Run the relevant test suite(s) locally and verify all tests pass.
4. Open a Pull Request describing the change, rationale, and test evidence.

## Code of Conduct

All participants are expected to follow our [Code of Conduct](CODE_OF_CONDUCT.md).
