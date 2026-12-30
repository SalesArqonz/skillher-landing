import { campaign } from '../content.js'

/** The video's repeating wall of ghosted type. Decorative only. */
export default function Backdrop({ rows = 8 }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden font-slot text-[clamp(5rem,11vw,11rem)] leading-[1.02] whitespace-nowrap text-white/[0.045] uppercase select-none"
    >
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className={i % 2 ? '-ml-[3vw]' : '-ml-[1vw]'}>
          {`${campaign.backdrop[i % 2]} `.repeat(4)}
        </div>
      ))}
    </div>
  )
}
