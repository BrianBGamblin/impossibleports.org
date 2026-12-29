import { KINDS } from './kinds.ts';

/** Sums up a part of the catalogue. Kept free of Astro and DOM code so it can be tested alone. */
export interface Entry {
  kind: string;
  /** The consoles and arcade boards it runs on. */
  hosts: string[];
  /** The systems it comes from: the guests. */
  platforms: string[];
}

const some = (n: number, name: string) => `${n} ${name}${n === 1 ? '' : 's'}`;

/** "2 ports, 1 emulator and 3 homebrew". */
export function amounts(kinds: string[]): string {
  const parts = KINDS.map(({ key, one, many }) => {
    const n = kinds.filter((kind) => kind === key).length;
    return n && `${n} ${n === 1 ? one : many}`;
  }).filter(Boolean);
  return parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`;
}

/**
 * "2 ports and 1 emulator across 3 guests and 2 hosts, with 3 pairings". A pairing is one guest on
 * one host, however many times it is listed. With `guest`, only that guest is counted.
 */
export function tally(entries: Entry[], guest = ''): string {
  const guests = new Set<string>();
  const hosts = new Set<string>();
  const pairings = new Set<string>();
  for (const { hosts: on, platforms } of entries) {
    for (const host of on) hosts.add(host);
    for (const platform of platforms) {
      if (guest && platform !== guest) continue;
      guests.add(platform);
      for (const host of on) pairings.add(`${platform}|${host}`);
    }
  }
  const what = amounts(entries.map(({ kind }) => kind));
  // One entry says it all by itself. Homebrew comes from nowhere else, and a few ports do not say.
  if (entries.length < 2) return what;
  if (!guests.size) return `${what} across ${some(hosts.size, 'host')}`;
  return `${what} across ${some(guests.size, 'guest')} and ${some(hosts.size, 'host')}, with ${some(pairings.size, 'pairing')}`;
}
