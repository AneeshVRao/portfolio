import { Pause, Play } from 'lucide-react'

/** Pause control for a marquee: hidden until focused for mouse users (they click the track), always shown on touch (CSS, hover: none). */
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
