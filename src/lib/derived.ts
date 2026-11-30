// Values derived from content.ts. Nothing here adds a claim; it only counts and indexes.
import { evidenceKinds, projects, type EvidenceKind, type Project } from "../data/content";

export const kindOrder = Object.keys(evidenceKinds) as EvidenceKind[];

export const allResults = projects.flatMap((p) => p.results);

export const resultCountByKind = kindOrder.reduce(
  (acc, k) => ({ ...acc, [k]: allResults.filter((r) => r.kind === k).length }),
  {} as Record<EvidenceKind, number>,
);

export const domains = Array.from(new Set(projects.map((p) => p.domain)));

export function projectKinds(p: Project): EvidenceKind[] {
  return kindOrder.filter((k) => p.results.some((r) => r.kind === k));
}

export function projectIndex(p: Project): string {
  return `P-${String(projects.indexOf(p) + 1).padStart(2, "0")}`;
}

export const negativeCount = projects.filter((p) => p.negative).length;
export const boundaryCount = projects.reduce((n, p) => n + p.boundary.length, 0);
