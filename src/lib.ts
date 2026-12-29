import { getCollection, type CollectionEntry } from 'astro:content';

/** Anything listed by console: a port or an emulator. */
export type Project = CollectionEntry<'ports' | 'emulators'>;

/** What it brings to the console: the platform a port comes from, or the systems an emulator runs. */
export const origins = (project: Project): string[] =>
  project.collection === 'emulators'
    ? project.data.emulates
    : project.data.platform
      ? [project.data.platform]
      : [];

const byUpdated = (a: Project, b: Project) =>
  b.data.updated.valueOf() - a.data.updated.valueOf() || a.id.localeCompare(b.id);

export const getNews = async () =>
  (await getCollection('news')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id),
  );

export const getPorts = async () => (await getCollection('ports')).sort(byUpdated);

export const getEmulators = async () => (await getCollection('emulators')).sort(byUpdated);

/** Ports and emulators together. */
export const getProjects = async (): Promise<Project[]> =>
  [...(await getPorts()), ...(await getEmulators())].sort(byUpdated);

export const getConsoles = async () =>
  (await getCollection('consoles')).sort((a, b) => a.data.order - b.data.order);

/** Display names by key, in display order. */
export const getConsoleNames = async (): Promise<Record<string, string>> =>
  Object.fromEntries((await getConsoles()).map(({ id, data }) => [id, data.name]));

/** In the order of the consoles they cover. */
export const getCommunities = async () => {
  const order = (await getConsoles()).map(({ id }) => id);
  const communities = await getCollection('communities');
  const covered = communities.flatMap(({ data }) => data.consoles);
  const twice = covered.find((key, i) => covered.indexOf(key) !== i);
  if (twice) throw new Error(`More than one community in src/content/communities has ${twice}.`);
  const first = (consoles: string[]) => Math.min(...consoles.map((key) => order.indexOf(key)));
  return communities.sort((a, b) => first(a.data.consoles) - first(b.data.consoles));
};
