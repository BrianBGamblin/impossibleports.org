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
