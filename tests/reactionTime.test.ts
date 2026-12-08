import assert from 'node:assert/strict';
import test from 'node:test';
import { toReactionMs } from '../src/hooks/fight-club/reactionTime.ts';

test('toReactionMs rounds the gap between paint and press', () => {
    assert.equal(toReactionMs(1000.4, 1412.9), 413);
    assert.equal(toReactionMs(1000, 1000), 0);
});

test('toReactionMs drops unusable measurements', () => {
    assert.equal(toReactionMs(null, 1400), null);
    assert.equal(toReactionMs(1400, 1000), null);
    assert.equal(toReactionMs(0, 60_001), null);
});
