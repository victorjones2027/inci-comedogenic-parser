# PoreLab INCI MCP Server - Cline Autonomous Installation Guide

Install `porelab-inci-mcp-server@1.0.0`, a zero-dependency Node.js stdio MCP server backed by **912 canonical INCI rules** and **863 aliases** with FDA/EU **1%-line positional weighting**.

## Prerequisites

- **Node.js 18+** (`node -v`) and `npx` available on `PATH`.
- No API keys, accounts, or paid subscriptions required.

## Network & Cache Disclosure

Obtain explicit user approval before running `npx porelab-inci-mcp-server@1.0.0`. The first launch downloads the pinned package from `registry.npmjs.org` and writes to the local npm cache. Subsequent `npx` launches can still contact `registry.npmjs.org` to check the package manifest before reading the cache. After the server starts, all INCI evaluations execute locally over stdio with zero outbound requests.

## Step 1 - Locate Cline MCP Settings

Open Cline's MCP configuration file (`cline_mcp_settings.json`):

- **macOS:** `~/Library/Application Support/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json`
- **Windows:** `%APPDATA%\Code\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json`
- **Linux:** `~/.config/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json`

## Step 2 - Add Server Configuration

Merge the following entry under `"mcpServers"` (do not overwrite existing servers):

```json
{
  "mcpServers": {
    "porelab-inci": {
      "command": "npx",
      "args": ["porelab-inci-mcp-server@1.0.0"],
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

## Step 3 - Verify Tools

After Cline restarts or refreshes MCP servers, confirm these three tools appear:

1. **`check_inci_list`**: Score a raw INCI ingredient string (`productType`: `"leave-on"` or `"rinse-off"`) across comedogenic (0-5), fungal acne (*Malassezia*), pregnancy, and barrier irritation modes using FDA/EU 1%-line weighting.
2. **`lookup_ingredient`**: Look up exact rule details for a canonical INCI name or alias.
3. **`list_high_risk_triggers`**: List top-risk comedogenic, fungal-acne, or pregnancy-flagged rules from the 912-entry reference set.

Smoke test prompt:

> Use `porelab-inci` to check: `Aqua, Glycerin, Niacinamide, Cetearyl Alcohol, Ceteareth-20, Phenoxyethanol` as `leave-on`.

Expected result: returns JSON with `database_rules: 912`, `matched_count: 6`, detects the 1%-line anchor (`Niacinamide` at position 3), outputs 4-mode scores (`comedogenic: 80`, `fungal_acne: 100`), and includes the educational-heuristic disclaimer.

## Optional: Run Directly From Source

If you prefer avoiding `npx`:

```bash
git clone https://github.com/victorjones2027/inci-comedogenic-parser.git
cd inci-comedogenic-parser/mcp-server
node src/server.js
```

*(Or run the pure Go module: `go get github.com/victorjones2027/inci-comedogenic-parser@v1.3.0`.)*

## Reference Links

- Interactive 4-mode web checker: https://noncomedogenicchecker.com/
- npm package: https://www.npmjs.com/package/porelab-inci-mcp-server
- Go module docs: https://pkg.go.dev/github.com/victorjones2027/inci-comedogenic-parser@v1.3.0
- Glama MCP directory (Rated B): https://glama.ai/mcp/servers/victorjones2027/inci-comedogenic-parser
- Open dataset DOI: https://doi.org/10.5281/zenodo.25742538
- License: MIT
