/** A console that runs the releases of another one, through a program. */
export interface Loader {
  name: string;
  console: string;
  via: string;
  url: string;
}

/** One entry for each program, with the consoles it does this for: "NAOMI, NAOMI 2". */
export function byLoader<T extends Loader>(loaders: T[]): Loader[] {
  const groups = new Map<string, Loader>();
  for (const { name, console, via, url } of loaders) {
    const key = `${console}|${via}`;
    const group = groups.get(key);
    groups.set(key, { console, via, url, name: group ? `${group.name}, ${name}` : name });
  }
  return [...groups.values()];
}
