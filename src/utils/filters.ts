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

/** What the grid shows: on "All" the standard row hides behind "More"; a filter shows every match at once. */
export const visibleProjects = <T extends { featured: boolean }>(filtered: T[], isAll: boolean, expanded: boolean) => {
  const featured = filtered.filter(p => p.featured)
  const rest = filtered.filter(p => !p.featured)
  const showMore = isAll && rest.length > 0
  return { featured, standard: showMore && !expanded ? [] : rest, showMore }
}
