import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { quoteStatus, phoneReview } from './quote.mjs';
const sample = JSON.parse(readFileSync(new URL('./example.json', import.meta.url)));
test('withdrawal survives imports and out-of-order replay', () => {
  assert.deepEqual(quoteStatus(sample.events), sample.expected);
  assert.deepEqual(quoteStatus([...sample.events].reverse()), sample.expected);
});
test('email request does not enable phone calls or marketing', () => {
  assert.deepEqual(quoteStatus([sample.events[0], sample.events[0]]),
    {replies:['email'], marketing:false, pendingTasks:1});
});
test('phone withdrawal does not erase an email inquiry', () => {
  const events = [...sample.events.map(e => ({...e,channel:'phone'})),sample.events[0]];
  assert.deepEqual(quoteStatus(events).replies,['email']);
});
test('formatted phone matches, ambiguous numbers require review', () => {
  const blocked = ['(202) 555-0100'];
  assert.equal(phoneReview('+1 202-555-0100',blocked),'blocked');
  assert.equal(phoneReview('2025550101',blocked),'check permission');
  assert.equal(phoneReview('555-0100',blocked),'manual review');
  assert.equal(phoneReview('2025550101',['unknown']),'manual review');
});
