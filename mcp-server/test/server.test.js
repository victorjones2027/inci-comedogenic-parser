import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SERVER_PATH = path.resolve(__dirname, '../src/server.js');

function startClient() {
  const child = spawn(process.execPath, [SERVER_PATH], {
    stdio: ['pipe', 'pipe', 'pipe']
  });
  let buf = '';
  const pending = new Map();
  let stderr = '';

  child.stderr.on('data', (d) => {
    stderr += d.toString('utf8');
  });

  child.stdout.on('data', (chunk) => {
    buf += chunk.toString('utf8');
    let nl;
    while ((nl = buf.indexOf('\n')) !== -1) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line) continue;
      const msg = JSON.parse(line);
      if (pending.has(msg.id)) {
        pending.get(msg.id)(msg);
        pending.delete(msg.id);
      }
    }
  });

  const request = (id, method, params = {}) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Timeout waiting for ${method}`)), 5000);
      pending.set(id, (msg) => {
        clearTimeout(timer);
        resolve(msg);
      });
      child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
    });

  const close = () =>
    new Promise((resolve) => {
      child.on('close', () => resolve({ stderr }));
      child.stdin.end();
    });

  return { request, close };
}

test('MCP stdio handshake: initialize -> tools/list -> tools/call (all 3 tools)', async () => {
  const client = startClient();
  try {
    const init = await client.request(1, 'initialize', {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'test-client', version: '1.0.0' }
    });
    assert.equal(init.result.serverInfo.name, 'porelab-inci-mcp-server');

    const listed = await client.request(2, 'tools/list');
    const names = listed.result.tools.map((t) => t.name).sort();
    assert.deepEqual(names, ['check_inci_list', 'list_high_risk_triggers', 'lookup_ingredient']);

    const checkRes = await client.request(3, 'tools/call', {
      name: 'check_inci_list',
      arguments: {
        ingredients: 'Aqua, Glycerin, Cetearyl Alcohol, Ceteareth-20, Phenoxyethanol, Isopropyl Myristate',
        product_type: 'leave-on'
      }
    });
    const parsedCheck = JSON.parse(checkRes.result.content[0].text);
    assert.equal(parsedCheck.database_rules, 912);
    assert.equal(parsedCheck.one_percent_line.position, 5);
    assert.equal(parsedCheck.synergy_detected.length, 1);
    assert.ok(parsedCheck.scores.comedogenic.score < 100);
    assert.ok(parsedCheck.links.interactive_checker.startsWith('https://noncomedogenicchecker.com/'));

    const lookupRes = await client.request(4, 'tools/call', {
      name: 'lookup_ingredient',
      arguments: { name: 'Coconut Oil' }
    });
    const parsedLookup = JSON.parse(lookupRes.result.content[0].text);
    assert.equal(parsedLookup.found, true);
    assert.ok(parsedLookup.comedogenic_rating >= 4);
    assert.ok(parsedLookup.reference_url.startsWith('https://noncomedogenicchecker.com/'));

    const trigRes = await client.request(5, 'tools/call', {
      name: 'list_high_risk_triggers',
      arguments: { category: 'fungal_acne', limit: 10 }
    });
    const parsedTrig = JSON.parse(trigRes.result.content[0].text);
    assert.equal(parsedTrig.returned, 10);
    assert.ok(parsedTrig.total_matching > 100);
  } finally {
    const { stderr } = await client.close();
    assert.equal(stderr, '');
  }
});
