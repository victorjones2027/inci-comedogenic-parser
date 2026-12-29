---
name: porelab-inci-checker
description: Parse cosmetic INCI ingredient lists offline against 912 canonical rules (863 aliases) with FDA/EU 1%-line positional weighting to screen comedogenic (0-5), Malassezia/fungal-acne, pregnancy, and barrier-irritant risks via the porelab-inci-mcp-server MCP tool.
---

# PoreLab INCI Checker Skill

Use this skill whenever a user pastes a skincare, sunscreen, makeup, or haircare INCI ingredient list and asks whether it clogs pores, triggers fungal acne (*Malassezia*), contains pregnancy cautions, or irritates sensitive skin barriers.

## MCP Server Setup (Zero-Dependency, Offline, No API Key)

Install and run via npm (Node.js 18+):

```bash
npx -y porelab-inci-mcp-server
```

Or configure in Claude Code / Cursor / Codex MCP settings:

```json
{
  "mcpServers": {
    "porelab-inci": {
      "command": "npx",
      "args": ["-y", "porelab-inci-mcp-server"]
    }
  }
}
```

## Available Tools

1. `check_inci_list` - Tokenizes an INCI string, estimates the FDA/EU 1% line, and returns four independent heuristic scores (`comedogenic`, `fungal_acne`, `pregnancy`, `sensitive`), synergy alerts, and matched triggers.
2. `lookup_ingredient` - Looks up a single canonical ingredient or alias across 912 rules.
3. `list_high_risk_triggers` - Lists high-risk entries filtered by category (`comedogenic`, `fungal_acne`, `pregnancy`).

## Web Checker & Open References

- Interactive 4-mode web analyzer: https://noncomedogenicchecker.com/
- Fungal-acne (Malassezia) checker: https://noncomedogenicchecker.com/fungal-acne-checker/
- Formula side-by-side compare: https://noncomedogenicchecker.com/compare/
- Top 100 skincare audit (2026): https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/
- npm package: https://www.npmjs.com/package/porelab-inci-mcp-server
- Go module: https://pkg.go.dev/github.com/victorjones2027/inci-comedogenic-parser@v1.3.0
- Glama MCP listing (rated B): https://glama.ai/mcp/servers/victorjones2027/inci-comedogenic-parser
- Zenodo archive (MIT): https://zenodo.org/records/25742538

## Important Scope Note

Always frame results as educational cosmetic-labeling heuristics derived from published ingredient rules, never as medical, obstetric, or dermatological advice.
