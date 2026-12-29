import assert from 'node:assert/strict';
import { test } from 'node:test';
import { tally } from '../src/tally.ts';

const port = (host: string, ...platforms: string[]) => ({ kind: 'ports', hosts: [host], platforms });
const emulator = (host: string, ...platforms: string[]) => ({ kind: 'emulators', hosts: [host], platforms });

test('counts each guest, host and pairing once', () => {
  assert.equal(
    tally([port('dreamcast', 'PC'), port('dreamcast', 'PC'), port('saturn', 'PC'), emulator('saturn', 'NES', 'Game Boy')]),
    '3 ports and 1 emulator across 3 guests and 2 hosts, with 4 pairings',
  );
});

test('counts one release on several hosts once, with a pairing for each', () => {
  const both = { kind: 'ports', hosts: ['dreamcast', 'naomi'], platforms: ['PC'] };
  assert.equal(tally([both, port('dreamcast', 'PC')]), '2 ports across 1 guest and 2 hosts, with 2 pairings');
});

test('counts only the chosen guest', () => {
  assert.equal(
    tally([emulator('saturn', 'NES', 'Game Boy'), emulator('psp', 'NES')], 'NES'),
    '2 emulators across 1 guest and 2 hosts, with 2 pairings',
  );
});

test('keeps it short for one entry, none, or no known guest', () => {
  assert.equal(tally([emulator('saturn', 'NES', 'Game Boy')]), '1 emulator');
  assert.equal(tally([]), '');
  assert.equal(tally([port('saturn'), port('saturn')]), '2 ports across 1 host');
});
