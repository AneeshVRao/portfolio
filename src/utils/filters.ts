/** Project filters: every tag shared by 2+ projects, most common first. */
export const sharedTags = (projects: { tags: string[] }[]): string[] => {
  const counts: Record<string, number> = {}
  for (const tag of projects.flatMap(p => p.tags)) counts[tag] = (counts[tag] ?? 0) + 1
  return Object.entries(counts)
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag)
}

/** A project with no shared tag goes under the "Other" filter, so every project stays reachable. */
export const isOther = (project: { tags: string[] }, shared: string[]): boolean =>
  !project.tags.some(t => shared.includes(t))
