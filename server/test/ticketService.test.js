import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTicket, generateTickets, validateTicket } from '../services/ticketService.js';

test('10,000 tickets satisfy every rule', () => {
  for (let i = 0; i < 10000; i++) {
    const grid = generateTicket();
    assert.ok(validateTicket(grid));
    assert.equal(new Set(grid.flat().filter(Boolean)).size, 15);
  }
});

test('batch is distinct and avoids existing tickets', () => {
  const first = generateTickets(100).map((t) => t.fingerprint);
  const next = generateTickets(100, first).map((t) => t.fingerprint);
  assert.equal(new Set([...first, ...next]).size, 200);
});

test('validator rejects broken tickets', () => {
  const short = generateTicket();
  short[0][short[0].findIndex((n) => n !== null)] = null;
  const outOfRange = generateTicket();
  outOfRange[0][outOfRange[0].findIndex((n) => n !== null)] = 99;
  // 15 numbers in 9 columns: some column holds 2+, so reversing rows breaks ordering.
  assert.equal(validateTicket(generateTicket().reverse()), false);
  assert.equal(validateTicket(short), false);
  assert.equal(validateTicket(outOfRange), false);
});

test('rejects invalid counts', () => {
  assert.throws(() => generateTickets(0), RangeError);
});
