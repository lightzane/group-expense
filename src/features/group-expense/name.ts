export const normalizeName = (name: string): string =>
  name.trim().replace(/\s+/g, " ").toLowerCase();
