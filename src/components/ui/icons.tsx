import { useId } from 'react'

export const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

export const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

// IBM striped wordmark; the pattern id must be unique per instance (the cert marquee renders it many times)
export const IbmIcon = () => {
  const id = useId()
  return (
    <svg viewBox="0 0 32 12" width="28" height="11" style={{ flexShrink: 0, marginRight: 2 }} aria-hidden="true">
      <defs>
        <pattern id={id} width="32" height="2" patternUnits="userSpaceOnUse">
          <rect width="32" height="1" style={{ fill: 'var(--brand-ibm)' }} />
        </pattern>
      </defs>
      <text x="0" y="10" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="11" fill={`url(#${id})`} letterSpacing="0">IBM</text>
    </svg>
  )
}

export const GoogleIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path style={{ fill: 'var(--brand-google-blue)' }} d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path style={{ fill: 'var(--brand-google-green)' }} d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path style={{ fill: 'var(--brand-google-yellow)' }} d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.88-2.6-2.88-4.53-6.19-4.53v2.84z"/>
    <path style={{ fill: 'var(--brand-google-red)' }} d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
  </svg>
)

export const MetaIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path style={{ fill: 'var(--brand-meta)' }} d="M15.54 7.5a4.23 4.23 0 0 0-3.54 2c-.9-1.2-2.1-2-3.54-2A4.46 4.46 0 0 0 4 12c0 2.5 2 4.5 4.46 4.5a4.23 4.23 0 0 0 3.54-2c.9 1.2 2.1 2 3.54 2A4.46 4.46 0 0 0 20 12c0-2.5-2-4.5-4.46-4.5zm-7.08 7A2.54 2.54 0 0 1 6 12a2.54 2.54 0 0 1 2.46-2.5c.78 0 1.5.38 1.95 1a5.61 5.61 0 0 0-1.95 1.5 1 1 0 0 0 .78 1.62c.5 0 .95-.25 1.17-.62a3.84 3.84 0 0 1-.78.78c-.45.38-1.03.62-1.63.62zm7.08 0a2.54 2.54 0 0 1-2.46-2.5c0-.6.24-1.18.69-1.56a1 1 0 0 0-.78-1.62c-.5 0-.95.25-1.17.62A5.61 5.61 0 0 0 13.59 11c.45-.62 1.17-1 1.95-1A2.54 2.54 0 0 1 18 12a2.54 2.54 0 0 1-2.46 2.5z"/>
  </svg>
)
