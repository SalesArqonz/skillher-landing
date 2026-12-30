import { glimpses } from '../content.js'
import RegisterButton from './RegisterButton.jsx'

export default function Glimpses() {
  return (
    <section aria-labelledby="glimpse-title" className="bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="glimpse-title" className="type-impact max-w-3xl text-[clamp(1.5rem,4vw,2.75rem)]">
          Here’s a glimpse of what learning looks like
        </h2>
        <p className="mt-4 text-lg text-white/90">From past online sessions.</p>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {glimpses.map(({ src, caption, alt }) => (
            <li key={src}>
              <figure>
                <div className="border-[3px] border-frame p-1.5 sm:p-2">
                  <img
                    src={src}
                    alt={alt ?? 'Session slide'}
                    width="334"
                    height="194"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[334/194] w-full object-cover"
                  />
                </div>
                {caption && (
                  <figcaption className="mt-3 text-sm leading-snug text-white/90 sm:text-base">{caption}</figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
        <RegisterButton className="mt-12 w-full sm:w-auto" />
      </div>
    </section>
  )
}
