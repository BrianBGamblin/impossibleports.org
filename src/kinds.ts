/** What the catalogue lists: the collections, and what to call one and many of them. */
export const KINDS = [
  { key: 'ports', title: 'Ports', one: 'port', many: 'ports' },
  { key: 'emulators', title: 'Emulators', one: 'emulator', many: 'emulators' },
  { key: 'homebrew', title: 'Homebrew', one: 'homebrew', many: 'homebrew' },
  { key: 'independent', title: 'Independently Published', one: 'independently published', many: 'independently published' },
] as const;

export type Kind = (typeof KINDS)[number]['key'];
