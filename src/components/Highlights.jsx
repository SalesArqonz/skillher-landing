import { useRef } from 'react'
import { campaign } from '../content.js'
import { useInView } from '../hooks/useInView.js'
import Backdrop from './Backdrop.jsx'

export default function Highlights() {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, threshold: 0.4 })

  return (
    <section aria-labelledby="skillher-title" className="bg-panel">
      <div className="mx-auto max-w-4xl px-5 pt-20 sm:px-8 lg:pt-28">
        <h2 id="skillher-title" className="type-impact text-center text-[clamp(2.5rem,12vw,7.5rem)] leading-none">
          <span className="text-sky">Skill</span>
          <span className="text-rose">her</span>
        </h2>
        <div ref={ref} className="draw-box relative mt-8 px-6 py-10 sm:py-14" data-seen={seen}>
          <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
            <rect width="100%" height="100%" rx="24" pathLength="1" fill="none" stroke="var(--color-sky)" strokeWidth="4" />
          </svg>
          <ul className="space-y-3 text-center text-[clamp(1.35rem,5.6vw,2.75rem)] leading-tight">
            {campaign.highlights.map((item, i) => (
              <li
                key={item}
                data-seen={seen}
                className="transition-[filter,opacity] duration-700 data-[seen=false]:opacity-0 data-[seen=false]:blur-md"
                style={{ transitionDelay: `${500 + i * 250}ms` }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative isolate mt-20 overflow-hidden bg-royal lg:mt-28">
        <Backdrop />
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 lg:gap-20 lg:py-28">
          {campaign.outcomes.map((outcome) => (
            <p key={outcome} className="type-impact text-[clamp(1.5rem,3.7vw,3rem)]">
              {outcome}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
