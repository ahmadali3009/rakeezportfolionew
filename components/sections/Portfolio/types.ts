import type { ProjectCategory } from "@/data/projects";

/**
 * The plate record the client boundary receives.
 *
 * The server resolves every string against the dictionary before it crosses
 * into the bundle, so the client half of this section carries no copy of its
 * own and cannot invent any — which matters here more than anywhere else on the
 * site, because the dictionary supplies NO project title and NO client name.
 * `title` is portfolio.categories.*, and `client` is null for all six records.
 */
export type PlateData = {
  id: string;
  category: ProjectCategory;
  /** portfolio.projects.*.title — the real project name. */
  title: string;
  /** portfolio.categories.* — the kind of work, set beneath the name. */
  categoryLabel: string;
  /** portfolio.projects.*.description — the caption's text AND the image's alt. */
  description: string;
  /** Rendered only when the record is cleared to name someone. Currently never. */
  client: string | null;
  stack: readonly string[];
  /** null when there is no honest image; the plate then renders caption-only. */
  src: string | null;
  w: number | null;
  h: number | null;
};

export type FilterKey = "all" | ProjectCategory;

export type FilterItem = { key: FilterKey; label: string };
