import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluatePartCapacity,
  mmToInches,
  inchesToMm,
  kgToLbs,
  lbsToKg,
  validateDrawingFile,
  validateRfqForm,
  generateRfqReference,
} from './capacity';

test('unit conversions between metric and imperial are accurate', () => {
  assert.equal(mmToInches(2540), 100);
  assert.equal(inchesToMm(100), 2540);
  assert.equal(kgToLbs(9072), 20000);
  assert.equal(lbsToKg(20000), 9072);
});

test('evaluatePartCapacity matches TOS horizontal boring mills for large metric housing', () => {
  const result = evaluatePartCapacity({
    length: 2400,
    height: 1800,
    depth: 900,
    weight: 4536,
    unit: 'metric',
    process: 'horizontal-boring',
  });

  assert.equal(result.status, 'fits');
  assert.equal(result.craneExceeded, false);
  assert.equal(result.craneLoadPct, 50);
  assert.equal(result.matchedMachines.length, 3);
  assert.equal(result.matchedMachines.some((m) => m.machine.id === 'tos-whq-138'), true);
  assert.equal(result.matchedMachines.some((m) => m.machine.id === 'tos-whn-138'), true);
});

test('evaluatePartCapacity flags crane limit when weight exceeds 10 tons', () => {
  const result = evaluatePartCapacity({
    length: 2000,
    height: 1200,
    depth: 800,
    weight: 10500,
    unit: 'metric',
    process: 'horizontal-boring',
  });

  assert.equal(result.status, 'crane-exceeded');
  assert.equal(result.craneExceeded, true);
  assert.equal(result.matchedMachines.length, 0);
});

test('evaluatePartCapacity flags envelope exceeded when dimensions exceed travel', () => {
  const result = evaluatePartCapacity({
    length: 4100,
    height: 2200,
    depth: 900,
    weight: 5000,
    unit: 'metric',
    process: 'horizontal-boring',
  });

  assert.equal(result.status, 'envelope-exceeded');
  assert.equal(result.matchedMachines.length, 0);
});

test('evaluatePartCapacity handles imperial inputs accurately', () => {
  const result = evaluatePartCapacity({
    length: 120, // ~3048 mm
    height: 85,  // ~2159 mm (fits WHQ 13.8 maxY 2500, not WHN 13.8 maxY 2000)
    depth: 40,   // ~1016 mm
    weight: 14000, // ~6350 kg
    unit: 'imperial',
    process: 'horizontal-boring',
  });

  assert.equal(result.status, 'fits');
  assert.equal(result.matchedMachines.length, 1);
  assert.equal(result.primaryMachine?.id, 'tos-whq-138');
});

test('validateDrawingFile accepts CAD/PDF drawings and rejects unsupported or oversized files', () => {
  assert.equal(validateDrawingFile({ name: 'chock_revC.step', size: 1_200_000 }), null);
  assert.equal(validateDrawingFile({ name: 'housing_drawing.PDF', size: 500_000 }), null);
  assert.notEqual(validateDrawingFile({ name: 'script.exe', size: 1000 }), null);
  assert.notEqual(validateDrawingFile({ name: 'huge.dwg', size: 60 * 1024 * 1024 }), null);
});

test('validateRfqForm catches missing/invalid fields and accepts valid submissions', () => {
  const invalidErrors = validateRfqForm({
    fullName: '',
    company: '',
    email: 'not-an-email',
    phone: '123',
    sector: 'steel',
    process: 'horizontal-boring',
    material: '',
    quantity: '0',
    notes: '',
  });

  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.company);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.material);
  assert.ok(invalidErrors.quantity);

  const validErrors = validateRfqForm({
    fullName: 'Elena Vance',
    company: 'Ontario Heavy Industries',
    email: 'elena.vance@ohi.ca',
    phone: '(905) 555-0194',
    sector: 'mining',
    process: 'horizontal-boring',
    material: 'AISI 4140 Forged Steel',
    quantity: '4',
    notes: 'H7 bearing bore tolerance required.',
  });

  assert.deepEqual(validErrors, {});
  assert.equal(generateRfqReference(1), 'RFQ-TP-2026-4101');
});

test('evaluatePartCapacity distinguishes verified, conditional, and exceeds qualification tiers', () => {
  const verified = evaluatePartCapacity({
    length: 2200,
    height: 1500,
    depth: 800,
    weight: 4000,
    unit: 'metric',
    process: 'horizontal-boring',
  });
  assert.equal(verified.qualificationTier, 'verified');

  const conditionalCrane = evaluatePartCapacity({
    length: 2200,
    height: 1500,
    depth: 800,
    weight: 8200, // ~90% crane load
    unit: 'metric',
    process: 'horizontal-boring',
  });
  assert.equal(conditionalCrane.status, 'fits');
  assert.equal(conditionalCrane.qualificationTier, 'conditional');

  const conditionalOverhang = evaluatePartCapacity({
    length: 3900, // slightly over 3500mm single setup, within multi-setup indexing margin
    height: 2000,
    depth: 1000,
    weight: 5000,
    unit: 'metric',
    process: 'horizontal-boring',
  });
  assert.equal(conditionalOverhang.status, 'envelope-exceeded');
  assert.equal(conditionalOverhang.qualificationTier, 'conditional');

  const exceedsAll = evaluatePartCapacity({
    length: 5500,
    height: 3200,
    depth: 1800,
    weight: 11500,
    unit: 'metric',
    process: 'horizontal-boring',
  });
  assert.equal(exceedsAll.qualificationTier, 'exceeds');
});

