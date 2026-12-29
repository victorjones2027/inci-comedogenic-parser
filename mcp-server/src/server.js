#!/usr/bin/env node
import { INCI_DB_COUNT } from './inci-data.js';
import { checkInciList, lookupIngredient, listHighRiskTriggers } from './parser.js';

const SERVER_INFO = {
  name: 'porelab-inci-mcp-server',
  version: '1.0.0'
};

const PROTOCOL_VERSION = '2024-11-05';

const TOOLS = [
  {
    name: 'check_inci_list',
    description: `Check a full cosmetic INCI ingredient list offline using ${INCI_DB_COUNT} canonical PoreLab rules and FDA/EU 1%-line positional weighting (leave-on or rinse-off). Returns comedogenic, fungal-acne (Malassezia), pregnancy, and barrier-sensitivity scores plus matched triggers and deep links.`,
    inputSchema: {
      type: 'object',
      properties: {
        ingredients: {
          type: 'string',
          description: 'Comma-separated INCI ingredient list copied from a product label.'
        },
        product_type: {
          type: 'string',
          enum: ['leave-on', 'rinse-off'],
          default: 'leave-on',
          description: 'Use "rinse-off" for cleansers or shampoos to apply 0.45x wash-off scaling.'
        }
      },
      required: ['ingredients']
    }
  },
  {
    name: 'lookup_ingredient',
    description: `Look up a single cosmetic INCI ingredient (or common alias) across ${INCI_DB_COUNT} canonical rules for comedogenic rating (0-5), Malassezia trigger status, pregnancy safety, barrier irritant level, rationale, and PoreLab reference URL.`,
    inputSchema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Canonical INCI name or synonym (e.g. "Isopropyl Myristate", "Coconut Oil", "Ceteareth-20").'
        }
      },
      required: ['name']
    }
  },
  {
    name: 'list_high_risk_triggers',
    description: 'List high-risk cosmetic INCI ingredients filtered by category ("comedogenic", "fungal_acne", or "pregnancy").',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: ['comedogenic', 'fungal_acne', 'pregnancy'],
          default: 'comedogenic',
          description: 'Risk category to list.'
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 100,
          default: 20,
          description: 'Maximum number of ingredients to return (1-100).'
        }
      },
      required: ['category']
    }
  }
];

function sendMessage(msg, useContentLength) {
  const payload = JSON.stringify(msg);
  if (useContentLength) {
    const byteLen = Buffer.byteLength(payload, 'utf8');
    process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${payload}`);
  } else {
    process.stdout.write(`${payload}\n`);
  }
}

function handleRequest(req, useContentLength) {
  if (!req || typeof req !== 'object') return;
  const { id, method, params } = req;

  // Notifications have no id
  if (id === undefined || id === null) {
    return;
  }

  try {
    if (method === 'initialize') {
      sendMessage({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO
        }
      }, useContentLength);
      return;
    }

    if (method === 'ping') {
      sendMessage({ jsonrpc: '2.0', id, result: {} }, useContentLength);
      return;
    }

    if (method === 'tools/list') {
      sendMessage({ jsonrpc: '2.0', id, result: { tools: TOOLS } }, useContentLength);
      return;
    }

    if (method === 'tools/call') {
      const toolName = params?.name;
      const args = params?.arguments || {};

      if (toolName === 'check_inci_list') {
        if (typeof args.ingredients !== 'string' || !args.ingredients.trim()) {
          sendMessage({
            jsonrpc: '2.0',
            id,
            result: {
              isError: true,
              content: [{ type: 'text', text: 'Parameter "ingredients" must be a non-empty string.' }]
            }
          }, useContentLength);
          return;
        }
        const res = checkInciList(args.ingredients, args.product_type || 'leave-on');
        sendMessage({
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] }
        }, useContentLength);
        return;
      }

      if (toolName === 'lookup_ingredient') {
        if (typeof args.name !== 'string' || !args.name.trim()) {
          sendMessage({
            jsonrpc: '2.0',
            id,
            result: {
              isError: true,
              content: [{ type: 'text', text: 'Parameter "name" must be a non-empty string.' }]
            }
          }, useContentLength);
          return;
        }
        const found = lookupIngredient(args.name);
        const body = found
          ? {
              found: true,
              inci_name: found.i,
              aliases: found.a,
              functional_role: found.r,
              comedogenic_rating: found.c,
              comedogenic_tier: found.t,
              fungal_acne_trigger: found.f,
              pregnancy_safety: found.p,
              irritant_level: found.ir,
              rationale: found.m,
              reference_url: found.u,
              disclaimer: 'Educational cosmetic ingredient reference only, not medical advice.'
            }
          : {
              found: false,
              query: args.name,
              message: 'Ingredient not found in the 912-rule local index. Check full checker at https://noncomedogenicchecker.com/'
            };
        sendMessage({
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: JSON.stringify(body, null, 2) }] }
        }, useContentLength);
        return;
      }

      if (toolName === 'list_high_risk_triggers') {
        const res = listHighRiskTriggers(args.category || 'comedogenic', args.limit ?? 20);
        sendMessage({
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: JSON.stringify(res, null, 2) }] }
        }, useContentLength);
        return;
      }

      sendMessage({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown tool: ${toolName}` }
      }, useContentLength);
      return;
    }

    sendMessage({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    }, useContentLength);
  } catch (err) {
    sendMessage({
      jsonrpc: '2.0',
      id,
      error: { code: -32603, message: String(err?.message || err) }
    }, useContentLength);
  }
}

let buffer = Buffer.alloc(0);

process.stdin.on('data', (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);

  while (buffer.length > 0) {
    const str = buffer.toString('utf8');
    if (str.startsWith('Content-Length:')) {
      const headerEnd = buffer.indexOf('\r\n\r\n');
      if (headerEnd === -1) break;
      const headerText = buffer.subarray(0, headerEnd).toString('utf8');
      const m = headerText.match(/Content-Length:\s*(\d+)/i);
      if (!m) {
        buffer = buffer.subarray(headerEnd + 4);
        continue;
      }
      const len = Number(m[1]);
      const bodyStart = headerEnd + 4;
      if (buffer.length < bodyStart + len) break;
      const jsonText = buffer.subarray(bodyStart, bodyStart + len).toString('utf8');
      buffer = buffer.subarray(bodyStart + len);
      try {
        handleRequest(JSON.parse(jsonText), true);
      } catch (err) {
        sendMessage({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, true);
      }
    } else {
      const nl = buffer.indexOf('\n');
      if (nl === -1) break;
      const line = buffer.subarray(0, nl).toString('utf8').trim();
      buffer = buffer.subarray(nl + 1);
      if (!line) continue;
      try {
        handleRequest(JSON.parse(line), false);
      } catch (err) {
        sendMessage({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, false);
      }
    }
  }
});

process.stdin.resume();
