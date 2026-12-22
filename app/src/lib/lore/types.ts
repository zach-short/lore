export type MemberId = number;

export type Member = {
  id: MemberId;
  username: string;
  name: string;
  n: number;
  mu: number;
  sigma: number;
  p75: number;
  w: number;
  skill?: number;
  top?: string[];
  lowconf?: boolean;
};

export type SeenEntry = {
  w: 0 | 1;
  r: number | null;
  l: 0 | 1;
  wl: 0 | 1;
  rw: number;
  d: string | null;
};

export type ScoreExplain = {
  c: [string, number][];
  w: number;
  pr: number | null;
  q: number | null;
  gt: number | null;
};

export type Score = {
  s: number;
  z: number;
  c: number;
  x?: ScoreExplain;
};

export type FilmKind = "movie" | "short" | "tv";

export type Providers = {
  f?: string[];
  r?: string[];
  b?: string[];
};

export type Film = {
  id: number;
  slug: string | null;
  tmdb: number | null;
  title: string;
  year: number | null;
  rt: number | null;
  kind: FilmKind;
  genres: string[];
  lang: string | null;
  poster: string | null;
  pool: 0 | 1;
  va: number | null;
  vc: number | null;
  pv: Providers;
  seen: Record<string, SeenEntry>;
  sc: Record<string, Score>;
};

export type ConfBands = {
  lo: number;
  hi: number;
  misery: number;
};

export type FeatBands = {
  pos: number;
  neg: number;
};

export type VetoEntry = {
  slug?: string;
  title?: string;
  by?: string;
  why?: string;
  date?: string;
};

export type LoreData = {
  generated_at: string;
  model_version: string;
  conf?: ConfBands;
  feat?: FeatBands;
  region?: string;
  services_precheck?: string[];
  members: Member[];
  films: Film[];
  veto?: VetoEntry[];
};

export type Mode = "blind" | "evangelist" | "rewatch";

export type Aggregation =
  | "avg_nomisery"
  | "avg"
  | "least_misery"
  | "most_pleasure";

export type Filters = {
  sv: string[];
  rent: boolean;
  rtmax: number;
  decades: number[];
  langs: string[];
  xg: string[];
  shorts: boolean;
  strict: boolean;
};

export type EvangelistAnnotation = {
  kind: "evangelist";
  who: Member;
  rating: number;
};

export type RewatchAnnotation = {
  kind: "rewatch";
  seers: { m: Member; r: number }[];
};

export type Annotation = EvangelistAnnotation | RewatchAnnotation;

export type Evaluation = {
  ok: boolean;
  key: number;
  ann: Annotation | null;
  star: number | null;
};

export type ScoredFilm = {
  film: Film;
  result: Evaluation;
};

export type EvaluationContext = {
  subset: MemberId[];
  mode: Mode;
  agg: Aggregation;
  strict: boolean;
  allMemberIds: MemberId[];
  membersById: Map<MemberId, Member>;
  conf: ConfBands;
};
