/** What one console has on the site. */
export interface Score {
  target: string;
  released: number;
  upcoming: number;
  emulators: number;
}
export interface Ranked extends Score {
  rank: number;
  ports: number;
  total: number;
}

/** Counts ports and emulators for each console. Consoles with neither are left out. */
export function score(
  projects: { collection: string; data: { target: string; stage: string } }[],
): Score[] {
  const scores = new Map<string, Score>();
  for (const { collection, data } of projects) {
    const { target, stage } = data;
    const entry = scores.get(target) ?? { target, released: 0, upcoming: 0, emulators: 0 };
    if (collection === 'emulators') entry.emulators++;
    else if (stage === 'upcoming') entry.upcoming++;
    else entry.released++;
    scores.set(target, entry);
  }
  return [...scores.values()];
}

/** Most ports and emulators first. More ports breaks a tie; a full tie shares the rank. */
export function rank(scores: Score[]): Ranked[] {
  const sorted = scores
    .map((s) => ({ ...s, ports: s.released + s.upcoming, total: s.released + s.upcoming + s.emulators }))
    .sort((a, b) => b.total - a.total || b.ports - a.ports || a.target.localeCompare(b.target));
  let place = 0;
  return sorted.map((s, i) => {
    const above = sorted[i - 1];
    if (!above || above.total !== s.total || above.ports !== s.ports) place = i + 1;
    return { ...s, rank: place };
  });
}
