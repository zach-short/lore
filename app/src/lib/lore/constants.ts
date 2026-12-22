import type { ConfBands, FeatBands } from "./types";

export const DEFAULT_CONF: ConfBands = { lo: 0.25, hi: 0.5, misery: 0.2 };
export const DEFAULT_FEAT: FeatBands = { pos: 0.1, neg: -0.15 };

export const MISERY_STARS = 2.5;

export const PRIOR_LED = 0.5;

export const THIN_HISTORY = 60;

export const REWATCH_Z = 0.5;

export const EVANGELIST_MIN = 4.0;

export const TMDB_POSTER_BASE = "https://image.tmdb.org/t/p/";

export function letterboxdUrl(
  slug: string | null,
  tmdb: number | null,
): `https://${string}` {
  if (slug) return `https://letterboxd.com/film/${slug}/`;
  return `https://www.themoviedb.org/movie/${tmdb ?? ""}`;
}

export function tmdbUrl(tmdb: number | null): `https://${string}` | null {
  return tmdb == null ? null : `https://www.themoviedb.org/movie/${tmdb}`;
}
