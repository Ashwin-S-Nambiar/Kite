import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bestStreak, better } from './best.ts';

test('fewer clicks beat a faster time', () => {
  assert.equal(
    better({ clicks: 6, time: 900 }, { clicks: 7, time: 100 }),
    true,
  );
  assert.equal(
    better({ clicks: 7, time: 100 }, { clicks: 6, time: 900 }),
    false,
  );
});

test('time breaks a tie, and an equal run keeps the first card', () => {
  assert.equal(
    better({ clicks: 6, time: 100 }, { clicks: 6, time: 200 }),
    true,
  );
  assert.equal(
    better({ clicks: 6, time: 200 }, { clicks: 6, time: 200 }),
    false,
  );
});

test('best streak spans months and ignores gaps', () => {
  assert.equal(bestStreak([]), 0);
  assert.equal(
    bestStreak([
      '2026-12-01',
      '2026-11-30',
      '2026-11-29',
      '2026-12-04',
      '2026-12-05',
    ]),
    3,
  );
});
