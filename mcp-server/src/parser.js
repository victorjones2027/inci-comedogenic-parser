import { INCI_DATA, INCI_DB_COUNT } from './inci-data.js';

export const ONE_PERCENT_MARKERS = new Set([
  'phenoxyethanol',
  'xanthan gum',
  'carbomer',
  'tocopherol',
  'tocopheryl acetate',
  'sodium hyaluronate',
  'allantoin',
  'ethylhexylglycerin',
  'caprylyl glycol',
  'chlorphenesin',
  'disodium edta',
  'tetrasodium edta',
  'sodium benzoate',
  'potassium sorbate',
  'parfum',
  'fragrance',
  'citric acid',
  'sodium hydroxide',
  'niacinamide',
  'panthenol',
  'ceramide np'
]);

const POLYMER_HINT_RE = /\b(copolymer|crosspolymer|polymer|dimethicone|peg-\d+|ppg-\d+|ester|ether)\b/i;

function normalizeKey(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9\/\-\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const INDEX = new Map();
for (const entry of INCI_DATA) {
  const keys = [entry.i, ...(entry.a || [])];
  for (const k of keys) {
    const nk = normalizeKey(k);
    if (nk && !INDEX.has(nk)) INDEX.set(nk, entry);
  }
}

export function parseInci(rawText) {
  if (!rawText || typeof rawText !== 'string') return [];
  const stripped = rawText
    .replace(/^(active|inactive)?\s*ingredients?\s*[:\-]\s*/i, '')
    .replace(/\r?\n+/g, ', ')
    .replace(/\s*\*\s*/g, ' ');

  const tokens = [];
  let current = '';
  let depth = 0;

  for (const ch of stripped) {
    if (ch === '(' || ch === '[') depth++;
    else if ((ch === ')' || ch === ']') && depth > 0) depth--;

    if ((ch === ',' || ch === ';') && depth === 0) {
      const cleaned = current.trim().replace(/\.$/, '');
      if (cleaned) tokens.push(cleaned);
      current = '';
    } else {
      current += ch;
    }
  }
  const tail = current.trim().replace(/\.$/, '');
  if (tail) tokens.push(tail);
  return tokens;
}

export function lookupIngredient(name) {
  const raw = String(name || '').trim();
  if (!raw) return null;
  const nk = normalizeKey(raw);
  if (INDEX.has(nk)) return INDEX.get(nk);

  if (raw.includes('/') && !POLYMER_HINT_RE.test(raw)) {
    const parts = raw.split('/').map((p) => normalizeKey(p)).filter(Boolean);
    for (const part of parts) {
      if (INDEX.has(part)) return INDEX.get(part);
    }
  }

  for (const entry of INCI_DATA) {
    if (normalizeKey(entry.i).includes(nk) && nk.length >= 4) return entry;
  }
  return null;
}

export function checkInciList(rawText, productType = 'leave-on') {
  const isRinseOff = String(productType).toLowerCase() === 'rinse-off';
  const tokens = parseInci(rawText);
  const resolved = tokens.map((token, idx) => {
    const nk = normalizeKey(token);
    const entry = lookupIngredient(token);
    return { token, position: idx + 1, nk, entry };
  });

  let onePercentIndex = -1;
  for (let i = 0; i < resolved.length; i++) {
    const r = resolved[i];
    const entryKey = r.entry ? normalizeKey(r.entry.i) : r.nk;
    if (ONE_PERCENT_MARKERS.has(r.nk) || ONE_PERCENT_MARKERS.has(entryKey)) {
      onePercentIndex = i;
      break;
    }
  }

  let porePenalty = 0;
  let fungalPenalty = 0;
  let pregPenalty = 0;
  let irPenalty = 0;

  const poreTriggers = [];
  const fungalTriggers = [];
  const pregnancyFlags = [];
  const sensitiveFlags = [];
  const unmatched = [];
  const seenCanon = new Set();

  for (let i = 0; i < resolved.length; i++) {
    const r = resolved[i];
    let zone = 'mid';
    let weight = 0.7;
    if (onePercentIndex >= 0 && i >= onePercentIndex) {
      zone = 'trace_lte_1pct';
      weight = 0.22;
    } else if (i < 5) {
      zone = 'top5_core';
      weight = 1.25;
    }
    const effWeight = isRinseOff ? weight * 0.45 : weight;

    if (!r.entry) {
      unmatched.push(r.token);
      continue;
    }

    const e = r.entry;
    seenCanon.add(normalizeKey(e.i));

    if (e.c >= 2) {
      porePenalty += e.c * 6.5 * effWeight;
      poreTriggers.push({
        inci: e.i,
        position: r.position,
        zone,
        comedogenic_rating: e.c,
        tier: e.t,
        reference_url: e.u
      });
    }
    if (e.f === 'yes' || e.f === 'caution') {
      const base = e.f === 'yes' ? 22 : 9;
      fungalPenalty += base * effWeight;
      fungalTriggers.push({
        inci: e.i,
        position: r.position,
        zone,
        fungal_acne_trigger: e.f,
        reference_url: e.u
      });
    }
    if (e.p === 'avoid' || e.p === 'caution') {
      pregPenalty += e.p === 'avoid' ? 50 : 18;
      pregnancyFlags.push({
        inci: e.i,
        position: r.position,
        pregnancy_safety: e.p,
        rationale: e.m,
        reference_url: e.u
      });
    }
    if (e.ir >= 2) {
      irPenalty += e.ir * 9 * effWeight;
      sensitiveFlags.push({
        inci: e.i,
        position: r.position,
        zone,
        irritant_level: e.ir,
        reference_url: e.u
      });
    }
  }

  const synergyDetected = [];
  if (seenCanon.has('cetearyl alcohol') && seenCanon.has('ceteareth-20')) {
    synergyDetected.push('Cetearyl Alcohol + Ceteareth-20 (classic comedogenic emulsifier pair)');
    porePenalty += isRinseOff ? 6 : 14;
  }

  const clamp = (n) => Math.max(0, Math.min(100, Math.round(100 - n)));
  const statusOf = (score) => (score >= 80 ? 'Passed' : score >= 60 ? 'Watchlist' : 'Trigger Alert');

  const poreScore = clamp(porePenalty);
  const fungalScore = clamp(fungalPenalty);
  const pregnancyScore = clamp(pregPenalty);
  const sensitiveScore = clamp(irPenalty);

  return {
    product_type: isRinseOff ? 'rinse-off' : 'leave-on',
    ingredient_count: tokens.length,
    matched_count: tokens.length - unmatched.length,
    database_rules: INCI_DB_COUNT,
    one_percent_line: onePercentIndex >= 0
      ? { position: onePercentIndex + 1, marker: resolved[onePercentIndex].token }
      : null,
    scores: {
      comedogenic: { score: poreScore, status: statusOf(poreScore) },
      fungal_acne: { score: fungalScore, status: statusOf(fungalScore) },
      pregnancy: { score: pregnancyScore, status: statusOf(pregnancyScore) },
      sensitive: { score: sensitiveScore, status: statusOf(sensitiveScore) }
    },
    synergy_detected: synergyDetected,
    pore_triggers: poreTriggers,
    fungal_acne_triggers: fungalTriggers,
    pregnancy_flags: pregnancyFlags,
    sensitive_flags: sensitiveFlags,
    unmatched_tokens: unmatched,
    links: {
      interactive_checker: 'https://noncomedogenicchecker.com/',
      pore_clogging_directory: 'https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/',
      fungal_acne_checker: 'https://noncomedogenicchecker.com/fungal-acne-checker/',
      one_percent_guide: 'https://noncomedogenicchecker.com/guides/how-to-read-inci-1-percent-line/'
    },
    disclaimer: 'Educational cosmetic INCI parsing heuristics only, not medical or dermatological advice.'
  };
}

export function listHighRiskTriggers(category = 'comedogenic', limit = 20) {
  const cat = String(category).toLowerCase();
  const maxItems = Math.max(1, Math.min(100, Number(limit) || 20));
  let filtered = [];

  if (cat === 'comedogenic') {
    filtered = INCI_DATA
      .filter((e) => e.c >= 3)
      .sort((a, b) => b.c - a.c || a.i.localeCompare(b.i));
  } else if (cat === 'fungal_acne' || cat === 'fungal') {
    filtered = INCI_DATA
      .filter((e) => e.f === 'yes')
      .sort((a, b) => b.c - a.c || a.i.localeCompare(b.i));
  } else if (cat === 'pregnancy') {
    filtered = INCI_DATA
      .filter((e) => e.p === 'avoid' || e.p === 'caution')
      .sort((a, b) => (b.p === 'avoid' ? 1 : 0) - (a.p === 'avoid' ? 1 : 0) || a.i.localeCompare(b.i));
  } else {
    throw new Error(`Unsupported category "${category}". Use "comedogenic", "fungal_acne", or "pregnancy".`);
  }

  return {
    category: cat,
    total_matching: filtered.length,
    returned: Math.min(maxItems, filtered.length),
    items: filtered.slice(0, maxItems).map((e) => ({
      inci_name: e.i,
      functional_role: e.r,
      comedogenic_rating: e.c,
      comedogenic_tier: e.t,
      fungal_acne_trigger: e.f,
      pregnancy_safety: e.p,
      irritant_level: e.ir,
      rationale: e.m,
      reference_url: e.u
    })),
    reference_url:
      cat === 'fungal_acne' || cat === 'fungal'
        ? 'https://noncomedogenicchecker.com/fungal-acne-checker/'
        : cat === 'pregnancy'
          ? 'https://noncomedogenicchecker.com/pregnancy-safe-skincare-checker/'
          : 'https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/'
  };
}
