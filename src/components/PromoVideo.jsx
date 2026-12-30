import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView.js'
import { PauseIcon, PlayIcon, SoundOffIcon, SoundOnIcon } from './Icons.jsx'

const media = `${import.meta.env.BASE_URL}media/`

const control =
  'flex size-12 items-center justify-center rounded-full bg-ink/80 text-white transition-colors hover:bg-ink'

/**
 * Plays muted while on screen and pauses when scrolled away. Visitors who prefer
 * reduced motion or save data get the poster, and nothing downloads until they press play.
 */
export default function PromoVideo() {
  const ref = useRef(null)
  const inView = useInView(ref, { threshold: 0.35 })
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [autoplay, setAutoplay] = useState(
    () =>
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !navigator.connection?.saveData,
  )

  useEffect(() => {
    const video = ref.current
    if (!inView) video.pause()
    else if (autoplay) video.play().catch(() => {}) // Blocked by the browser: the play button remains.
  }, [inView, autoplay])

  function togglePlay() {
    const video = ref.current
    setAutoplay(video.paused) // A visitor's pause sticks when they scroll back.
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border-[3px] border-sky bg-panel">
      <video
        ref={ref}
        className="block aspect-[9/16] w-full object-cover"
        src={`${media}skillher-promo.mp4`}
        poster={`${media}skillher-promo-poster.webp`}
        width="720"
        height="1280"
        preload="none"
        muted={muted}
        loop
        playsInline
        aria-label="NAREDCO Mahi SkillHER promotional video"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="absolute inset-x-3 bottom-3 flex justify-between">
        <button type="button" className={control} onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button type="button" className={control} onClick={() => setMuted(!muted)} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
          {muted ? <SoundOffIcon /> : <SoundOnIcon />}
        </button>
      </div>
    </div>
  )
}
