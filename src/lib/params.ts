/**
 * Reads the numeric id from a route segment. Older links used slugs like
 * "rick-sanchez-1", so the id is the last dash-separated part.
 */
export function parseId(segment: string): string | null {
  const id = segment.split("-").at(-1) ?? "";
  return /^[1-9]\d*$/.test(id) ? id : null;
}

export function parsePage(value: string | string[] | undefined): number {
  const page = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function parseSearch(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

/** Splits an episode code like "S01E02" into its season and episode numbers. */
export function parseEpisodeCode(code: string): { season: number; episode: number } | null {
  const match = /^S(\d+)E(\d+)$/i.exec(code);
  return match ? { season: Number(match[1]), episode: Number(match[2]) } : null;
}
