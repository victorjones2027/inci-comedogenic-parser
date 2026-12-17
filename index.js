/**
 * inci-comedogenic-parser
 * Zero-dependency ESM parser for cosmetic INCI ingredient lists with
 * 1%-line threshold estimation and 4-mode safety screening.
 *
 * Full 436+ INCI database & free AI bottle label scanner:
 * https://noncomedogenicchecker.com/
 */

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

/**
 * Curated high-signal starter reference set (canonical INCI -> risk profile).
 * For the complete 436+ canonical INCI & 700+ alias dataset, see PoreLab:
 * https://noncomedogenicchecker.com/pore-clogging-ingredients-checker/
 */
export const STARTER_INCI_RULES = {
  'isopropyl myristate': { comedogenic: 5, fungal: true, pregnancy: 'safe', role: 'Ester Emollient' },
  'isopropyl palmitate': { comedogenic: 4, fungal: true, pregnancy: 'safe', role: 'Ester Emollient' },
  'ethylhexyl palmitate': { comedogenic: 4, fungal: true, pregnancy: 'safe', role: 'Ester Emollient' },
  'cocos nucifera oil': { comedogenic: 4, fungal: true, pregnancy: 'safe', role: 'Plant Oil' },
  'myristyl myristate': { comedogenic: 5, fungal: true, pregnancy: 'safe', role: 'Wax Ester' },
  'laureth-4': { comedogenic: 5, fungal: true, pregnancy: 'safe', role: 'Surfactant / Emulsifier' },
  'carrageenan': { comedogenic: 5, fungal: false, pregnancy: 'safe', role: 'Algae Thickener' },
  'sodium chloride': { comedogenic: 5, fungal: false, pregnancy: 'safe', role: 'Viscosity Salt' },
  'cetearyl alcohol': { comedogenic: 2, fungal: false, pregnancy: 'safe', role: 'Fatty Alcohol' },
  'ceteareth-20': { comedogenic: 2, fungal: true, pregnancy: 'safe', role: 'Emulsifier' },
  'cetyl alcohol': { comedogenic: 2, fungal: false, pregnancy: 'safe', role: 'Fatty Alcohol' },
  'polysorbate 20': { comedogenic: 0, fungal: true, pregnancy: 'safe', role: 'Solubilizer' },
  'polysorbate 60': { comedogenic: 0, fungal: true, pregnancy: 'safe', role: 'Emulsifier' },
  'retinol': { comedogenic: 0, fungal: false, pregnancy: 'avoid', role: 'Retinoid Active' },
  'retinal': { comedogenic: 0, fungal: false, pregnancy: 'avoid', role: 'Retinoid Active' },
  'adapalene': { comedogenic: 0, fungal: false, pregnancy: 'avoid', role: 'Retinoid Active' },
  'tazarotene': { comedogenic: 0, fungal: false, pregnancy: 'avoid', role: 'Retinoid Active' },
  'hydroquinone': { comedogenic: 0, fungal: false, pregnancy: 'avoid', role: 'Depigmenting Active' },
  'ethylhexyl methoxycinnamate': { comedogenic: 0, fungal: true, pregnancy: 'caution', role: 'Chemical UV Filter' },
  'salicylic acid': { comedogenic: 0, fungal: false, pregnancy: 'caution', role: 'BHA Exfoliant' },
  'parfum': { comedogenic: 0, fungal: false, pregnancy: 'caution', role: 'Fragrance' },
  'aqua': { comedogenic: 0, fungal: false, pregnancy: 'safe', role: 'Solvent' },
  'glycerin': { comedogenic: 0, fungal: false, pregnancy: 'safe', role: 'Humectant' },
  'squalane': { comedogenic: 0, fungal: false, pregnancy: 'safe', role: 'Emollient' },
  'niacinamide': { comedogenic: 0, fungal: false, pregnancy: 'safe', role: 'Barrier Active' },
  'panthenol': { comedogenic: 0, fungal: false, pregnancy: 'safe', role: 'Soothing Humectant' },
  'phenoxyethanol': { comedogenic: 0, fungal: false, pregnancy: 'safe', role: 'Preservative' }
};

const ALIAS_MAP = {
  water: 'aqua',
  eau: 'aqua',
  'coconut oil': 'cocos nucifera oil',
  fragrance: 'parfum',
  octinoxate: 'ethylhexyl methoxycinnamate'
};

const POLYMER_HINT_RE = /\b(copolymer|crosspolymer|polymer|dimethicone|peg-\d+|ppg-\d+|ester|ether)\b/i;

/**
 * Clean and split a raw cosmetic INCI label string into ordered entries.
 * Preserves slash-joined copolymers/crosspolymers and parenthetical notes.
 */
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

    if ((ch === ',' || ch === ';' || ch === '•') && depth === 0) {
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

/**
 * Normalize an INCI token without corrupting slash-based copolymer names.
 */
export function normalizeInciToken(token) {
  const clean = String(token || '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

  if (ALIAS_MAP[clean]) return ALIAS_MAP[clean];
  if (STARTER_INCI_RULES[clean]) return clean;

  // Handle bilingual label aliases like "Aqua/Water/Eau" while preserving copolymers
  if (clean.includes('/') && !POLYMER_HINT_RE.test(clean)) {
    for (const part of clean.split('/').map((s) => s.trim()).filter(Boolean)) {
      const mapped = ALIAS_MAP[part] || part;
      if (STARTER_INCI_RULES[mapped] || ONE_PERCENT_MARKERS.has(mapped)) return mapped;
    }
  }
  return clean;
}

/**
 * Estimate the 1% formulation threshold index (1-based).
 * Under FDA/EU INCI rules, ingredients below 1% may be listed in any order.
 */
export function detectOnePercentLine(normalizedTokens) {
  for (let i = 0; i < normalizedTokens.length; i++) {
    const pos = i + 1;
    if (pos >= 4 && ONE_PERCENT_MARKERS.has(normalizedTokens[i])) {
      return { index: pos, marker: normalizedTokens[i] };
    }
  }
  const fallback = Math.max(6, Math.ceil(normalizedTokens.length * 0.65));
  return { index: fallback, marker: null };
}

/**
 * Analyze an INCI formula string with 1%-line positional weighting and rinse-off scaling.
 */
export function analyzeInci(rawText, { productType = 'leave-on' } = {}) {
  const rawTokens = parseInci(rawText);
  const normalized = rawTokens.map(normalizeInciToken);
  const onePercent = detectOnePercentLine(normalized);
  const isRinseOff = productType === 'rinse-off';

  const items = [];
  let comedogenicPenalty = 0;
  let fungalTriggers = 0;
  let pregnancyAvoid = 0;
  let matchedCount = 0;

  for (let i = 0; i < rawTokens.length; i++) {
    const position = i + 1;
    const key = normalized[i];
    const rule = STARTER_INCI_RULES[key] || null;

    // 1%-line precedence: ingredients at/after the 1% marker are always trace
    let zone = 'mid';
    let zoneWeight = 0.7;
    if (position >= onePercent.index) {
      zone = 'trace';
      zoneWeight = 0.22;
    } else if (position <= 5) {
      zone = 'core';
      zoneWeight = 1.25;
    }

    if (rule) {
      matchedCount++;
      if (rule.comedogenic >= 2) {
        const base = rule.comedogenic === 5 ? 28 : rule.comedogenic === 4 ? 20 : rule.comedogenic === 3 ? 13 : 6;
        const rinseScale = isRinseOff ? 0.45 : 1.0;
        comedogenicPenalty += Math.round(base * zoneWeight * rinseScale);
      }
      if (rule.fungal) fungalTriggers++;
      if (rule.pregnancy === 'avoid') pregnancyAvoid++;
    }

    items.push({ position, raw: rawTokens[i], normalized: key, zone, zoneWeight, rule });
  }

  // Classic emulsifier synergy: Cetearyl Alcohol + Ceteareth-20 above 1% line
  const hasCoreCetearyl = items.some((x) => x.normalized === 'cetearyl alcohol' && x.zone !== 'trace');
  const hasCoreCeteareth20 = items.some((x) => x.normalized === 'ceteareth-20' && x.zone !== 'trace');
  const synergyDetected = hasCoreCetearyl && hasCoreCeteareth20;
  if (synergyDetected) comedogenicPenalty += isRinseOff ? 5 : 12;

  const comedogenicScore = Math.max(0, Math.min(100, 100 - comedogenicPenalty));
  return {
    totalCount: rawTokens.length,
    matchedCount,
    onePercentLine: onePercent,
    productType: isRinseOff ? 'rinse-off' : 'leave-on',
    comedogenicScore,
    fungalTriggers,
    pregnancyAvoid,
    synergyDetected,
    items
  };
}
