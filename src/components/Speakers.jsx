import { speakers } from '../programme.js'

/** Portraits sit over a blue band, as on the brochure's speaker page. */
export default function Speakers() {
  return (
    <section aria-labelledby="speakers-title" className="bg-royal">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="speakers-title" className="type-impact text-[clamp(1.6rem,4vw,2.75rem)]">
          Know your session speakers
        </h2>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-12">
          {speakers.map(({ photo, name, role }) => (
            <li key={name} className="w-full max-w-sm sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)]">
              <div className="relative isolate px-5">
                <div aria-hidden="true" className="absolute inset-x-0 top-[12%] bottom-[14%] -z-10 bg-sky" />
                <img
                  src={photo}
                  alt=""
                  width="514"
                  height="410"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[514/408] w-full object-cover"
                />
              </div>
              <h3 className="mt-5 px-5 text-xl font-bold">{name}</h3>
              <p className="mt-1 px-5 leading-snug text-white/90">{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
