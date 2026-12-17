import test from 'node:test';
import assert from 'node:assert/strict';
import { parseInci, normalizeInciToken, detectOnePercentLine, analyzeInci } from './index.js';

test('parseInci strips prefix and preserves parentheticals', () => {
  const list = parseInci('Ingredients: Aqua/Water/Eau, Glycerin, Butyrospermum Parkii (Shea) Butter, Phenoxyethanol.');
  assert.deepEqual(list, [
    'Aqua/Water/Eau',
    'Glycerin',
    'Butyrospermum Parkii (Shea) Butter',
    'Phenoxyethanol'
  ]);
});

test('normalizeInciToken preserves slash copolymers instead of splitting base oil', () => {
  assert.equal(normalizeInciToken('Aqua/Water/Eau'), 'aqua');
  assert.equal(
    normalizeInciToken('Hydrogenated Castor Oil/Sebacic Acid Copolymer'),
    'hydrogenated castor oil/sebacic acid copolymer'
  );
});

test('1%-line marker at #4 takes precedence over Top-5 core zone', () => {
  const res = analyzeInci('Aqua, Glycerin, Niacinamide, Phenoxyethanol, Cocos Nucifera Oil');
  assert.equal(res.onePercentLine.index, 4);
  assert.equal(res.items[4].zone, 'trace');
});

test('rinse-off scaling lowers wash-off comedogenic penalty', () => {
  const formula = 'Aqua, Isopropyl Myristate, Glycerin, Phenoxyethanol';
  const leaveOn = analyzeInci(formula, { productType: 'leave-on' });
  const rinseOff = analyzeInci(formula, { productType: 'rinse-off' });
  assert.ok(rinseOff.comedogenicScore > leaveOn.comedogenicScore);
});

test('detects Cetearyl Alcohol + Ceteareth-20 synergy & pregnancy retinoids', () => {
  const res = analyzeInci('Aqua, Cetearyl Alcohol, Ceteareth-20, Glycerin, Phenoxyethanol, Retinol');
  assert.equal(res.synergyDetected, true);
  assert.equal(res.pregnancyAvoid, 1);
  assert.ok(res.comedogenicScore < 100);
});
