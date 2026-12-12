import { Pause, Play } from 'lucide-react'

/** Keyboard/screen-reader control for a marquee: hidden until focused. Mouse users click the track instead. */
export default function MarqueeToggle({ paused, onToggle, pauseLabel, playLabel }: {
  paused: boolean
  onToggle: () => void
  pauseLabel: string
  playLabel: string
}) {
  return (
    <button type="button" className="marquee-toggle" onClick={onToggle}>
      {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      {paused ? playLabel : pauseLabel}
    </button>
  )
}
