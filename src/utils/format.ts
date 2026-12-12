/** Contribution total for display; '—' when the API gave nothing (never an invented number). */
export const formatContributions = (total: number | null | undefined): string =>
  total == null ? '—' : total.toLocaleString('en-US')
