# porelab-inci-mcp-server
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-victorjones2027-inci-comedogenic-parser-aeb095c9/badge.svg)](https://www.tensorblock.co/mcp/servers/github-victorjones2027-inci-comedogenic-parser-aeb095c9)


Zero-dependency local **Model Context Protocol (MCP)** server (Node.js 18+, stdio JSON-RPC 2.0) for offline cosmetic **INCI** ingredient checking across **912 canonical rules**.

Powered by [PoreLab](https://noncomedogenicchecker.com/) (MIT license). No API keys, no external network calls, zero npm dependencies.

## Tools Exposed

1. **`check_inci_list`**
   - Parses a raw comma-separated INCI label, detects the FDA/EU **1% threshold line**, applies positional weighting (`Top-5 1.25x`, `Mid 0.70x`, `Trace <=1% 0.22x`, `Rinse-off 0.45x`), flags emulsifier synergy pairs (e.g., `Cetearyl Alcohol + Ceteareth-20`), and returns scores across four modes: **comedogenic (0-5)**, **fungal acne (Malassezia)**, **pregnancy safety**, and **barrier sensitivity**, with direct links to PoreLab guides.
2. **`lookup_ingredient`**
   - Looks up a single canonical INCI name or common alias (e.g., `"Coconut Oil"`, `"Isopropyl Myristate"`, `"Ceteareth-20"`) and returns its full risk profile and reference URL.
3. **`list_high_risk_triggers`**
   - Lists high-risk cosmetic ingredients filtered by `"comedogenic"` (rating 3-5), `"fungal_acne"` (Malassezia triggers), or `"pregnancy"` (avoid/caution).

## Installation & Client Configuration

Requires **Node.js 18+**. Clone the repo locally:

```bash
git clone https://github.com/victorjones2027/porelab-inci-mcp-server.git
```

### Claude Desktop / Cursor / Windsurf (`mcpServers`)

```json
{
  "mcpServers": {
    "porelab-inci": {
      "command": "node",
      "args": ["/path/to/porelab-inci-mcp-server/src/server.js"]
    }
  }
}
```

## Run Tests

```bash
npm test
```

The test suite spawns `src/server.js` over stdio and executes the full `initialize` -> `tools/list` -> `tools/call` cycle across all three tools.

## Related Resources

- Interactive 4-mode INCI analyzer: [noncomedogenicchecker.com](https://noncomedogenicchecker.com/)
- Pore-clogging scale directory: [noncomedogenicchecker.com/pore-clogging-ingredients-checker/](https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/)
- Fungal acne (Malassezia) checker: [noncomedogenicchecker.com/fungal-acne-checker/](https://noncomedogenicchecker.com/fungal-acne-checker/)
- 2026 Top 100 Skincare INCI Audit & CSV: [noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/](https://noncomedogenicchecker.com/research/top-100-skincare-comedogenic-audit-2026/)
- Open JS parser & CSV datasets: [victorjones2027/inci-comedogenic-parser](https://github.com/victorjones2027/inci-comedogenic-parser)

## Disclaimer

Educational cosmetic INCI parsing heuristics only, not medical or dermatological advice.

## License

MIT (c) 2026 Victor Jones / PoreLab.
