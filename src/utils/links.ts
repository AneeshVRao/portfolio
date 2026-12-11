/** Button label for a project's live link, named after where it actually goes. */
export const liveLinkLabel = (url: string): string => {
  const host = new URL(url).hostname
  if (host.endsWith('pypi.org')) return 'PyPI ↗'
  if (host === 'play.google.com') return 'Play Store ↗'
  return 'Live ↗'
}
