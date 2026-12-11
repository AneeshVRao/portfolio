import { useEffect, useState, useRef } from 'react'
import { formatContributions } from '../utils/format'
import { useInView, useReducedMotion, motion, AnimatePresence } from 'framer-motion'
import { aboutData } from '../data/about'
import FadeUp from './ui/FadeUp'
import SectionEyebrow from './ui/SectionEyebrow'

function StatCounter({ target, valueString }: { target: number; valueString: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const reduceMotion = useReducedMotion()

  const suffix = valueString.replace(/[0-9,]/g, '')

  useEffect(() => {
    if (!inView || reduceMotion) return
    const end = target
    const duration = 1200
    const startTime = performance.now()
    let frameId: number

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      const easeProgress = progress * (2 - progress)
      const currentCount = Math.floor(easeProgress * end)
      setCount(currentCount)

      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    frameId = requestAnimationFrame(animate)
    return () => {
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [inView, target, reduceMotion])

  return (
    <span ref={ref} className="stat-val">
      {reduceMotion ? valueString : <>{count.toLocaleString('en-US')}{suffix}</>}
    </span>
  )
}

interface ContributionDay {
  date: string
  count: number
  level: number
}

interface GithubContributionsResponse {
  total: {
    [year: string]: number
  }
  contributions: ContributionDay[]
}

function validateContribData(data: unknown): GithubContributionsResponse | null {
  if (!data || typeof data !== 'object') return null
  const d = data as Record<string, unknown>
  if (!d.total || typeof d.total !== 'object') return null
  
  const totalObj = d.total as Record<string, unknown>
  for (const key in totalObj) {
    if (typeof totalObj[key] !== 'number') return null
  }
  
  if (!Array.isArray(d.contributions)) return null
  for (const c of d.contributions) {
    if (!c || typeof c !== 'object') return null
    const day = c as Record<string, unknown>
    if (typeof day.date !== 'string' || typeof day.count !== 'number' || typeof day.level !== 'number') {
      return null
    }
  }
  
  return data as GithubContributionsResponse
}

function GithubContributions({
  data,
  totalContributions,
  loading,
  error,
}: {
  data: GithubContributionsResponse | null
  totalContributions: number | null
  loading: boolean
  error: boolean
}) {
  if (error) {
    return (
      <div className="github-contrib-card">
        <p className="github-contrib-error">{aboutData.githubCard.error}</p>
      </div>
    )
  }

  const lastYearContribs = data?.contributions
    ? [...data.contributions]
        .sort((a, b) => a.date.localeCompare(b.date))
        .filter(c => c.date <= new Date().toISOString().split('T')[0])
        .slice(-371)
    : []

  return (
    <div className="github-contrib-card">
      <div className="github-contrib-header">
        <h4 className="github-contrib-title">{aboutData.githubCard.panelTitle}</h4>
        <span className="github-contrib-count">
          {loading ? aboutData.githubCard.loadingShort : aboutData.githubCard.panelCaption.replace('{n}', formatContributions(totalContributions))}
        </span>
      </div>

      <div className="github-contrib-scroll">
        {loading ? (
          <div className="github-contrib-loading">
            <div className="github-contrib-spinner"></div>
            <span>{aboutData.githubCard.loadingGrid}</span>
          </div>
        ) : (
          <div className="github-contrib-grid">
            {lastYearContribs.map((day) => (
              <div
                key={day.date}
                className={`contrib-cell contrib-level-${day.level}`}
                title={`${day.count} contributions on ${day.date}`}
              />
            ))}
          </div>
        )}
      </div>

      {!loading && (
        <div className="github-contrib-footer">
          <div className="github-contrib-legend">
            <span>{aboutData.githubCard.legendLess}</span>
            <div className="contrib-cell contrib-level-0" />
            <div className="contrib-cell contrib-level-1" />
            <div className="contrib-cell contrib-level-2" />
            <div className="contrib-cell contrib-level-3" />
            <div className="contrib-cell contrib-level-4" />
            <span>{aboutData.githubCard.legendMore}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default function About() {
  const [contribData, setContribData] = useState<GithubContributionsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  const totalContributions = contribData?.total
    ? Object.values(contribData.total).reduce((sum, val) => sum + val, 0)
    : null

  useEffect(() => {
    const controller = new AbortController()
    let timedOut = false
    const timer = setTimeout(() => { timedOut = true; controller.abort() }, 10000)
    fetch(`https://github-contributions-api.jogruber.de/v4/${aboutData.githubCard.user}`, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error('API response error')
        return res.json()
      })
      .then((resData: unknown) => {
        const validated = validateContribData(resData)
        if (validated) {
          setContribData(validated)
          setLoading(false)
        } else {
          throw new Error('API response failed validation')
        }
      })
      .catch(err => {
        if (err.name !== 'AbortError' || timedOut) {
          console.error('Error fetching contributions:', err)
          setError(true)
          setLoading(false)
        }
      })
      .finally(() => clearTimeout(timer))
    return () => { clearTimeout(timer); controller.abort() }
  }, [])

  return (
    <section id="about" style={{ background: 'var(--bg-light)', padding: '80px 0' }} aria-label="About Aneesh">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Headline copy */}
          <FadeUp>
            <SectionEyebrow>{aboutData.eyebrow}</SectionEyebrow>
            <h2 id="about-heading" className="sr-only">{aboutData.heading}</h2>
            <h3 className="about__headline">
              {aboutData.headline.map((part, index) => (
                part.bold ? (
                  <strong key={index}>{part.text}</strong>
                ) : (
                  <span key={index}>{part.text}</span>
                )
              ))}
            </h3>
          </FadeUp>

          {/* Right Column: Statistics Grid */}
          <div className="stats-grid">
            {aboutData.stats.map((stat, index) => {
              return (
                <FadeUp key={index} delay={index * 0.1}>
                  <div className="stat-card">
                    <StatCounter target={stat.numericValue} valueString={stat.value} />
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </FadeUp>
              )
            })}
            
            {/* Interactive 4th block for GitHub Contributions */}
            <FadeUp delay={0.3}>
              <button 
                className={`stat-card stat-card--interactive ${isExpanded ? 'stat-card--active' : ''}`}
                onClick={() => setIsExpanded(!isExpanded)}
                style={{ 
                  cursor: 'pointer', 
                  width: '100%', 
                  textAlign: 'left',
                  border: isExpanded ? '1px solid var(--accent)' : '1px solid var(--border)',
                  display: 'block'
                }}
                aria-expanded={isExpanded}
                aria-controls="github-contributions-panel"
              >
                <div className="stat-val" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                  {loading ? (
                    <span style={{ fontSize: '28px', color: 'var(--text-secondary)' }}>{aboutData.githubCard.loading}</span>
                  ) : error || totalContributions === null ? (
                    <span>{formatContributions(null)}</span>
                  ) : (
                    <StatCounter target={totalContributions} valueString={formatContributions(totalContributions)} />
                  )}
                </div>
                <div className="stat-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <span>{aboutData.githubCard.label}</span>
                  <span aria-hidden="true" style={{ 
                    fontSize: '10px', 
                    color: 'var(--accent)', 
                    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease',
                    marginLeft: '8px'
                  }}>
                    ▼
                  </span>
                </div>
              </button>
            </FadeUp>
          </div>
        </div>

        {/* Collapsible GitHub Contribution Chart below About Grid */}
        {/* wrapper stays mounted so aria-controls always resolves */}
        <div id="github-contributions-panel">
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: 'auto', opacity: 1, marginTop: 48 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <GithubContributions data={contribData} totalContributions={totalContributions} loading={loading} error={error} />
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
