import { campaign } from '../content.js'
import { modules } from '../programme.js'

/** One row per day. Native <details> keeps it keyboard-friendly and searchable. */
export default function Schedule() {
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="bg-white text-ink [&_:focus-visible]:outline-royal">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="schedule-title" className="type-impact text-[clamp(1.6rem,4vw,2.75rem)] text-royal">
          Programme schedule
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          One module a day, online, {campaign.time}. Select a day to see what it covers.
        </p>
        <div className="mt-10 border-b border-royal/25">
          {modules.map(({ day, weekday, number, topic, covers }, i) => (
            <details key={day} open={i === 0} className="group border-t border-royal/25">
              <summary className="grid cursor-pointer list-none grid-cols-[4.25rem_1fr_1.5rem] items-center gap-x-4 py-5 hover:bg-[#f1f5fc] sm:grid-cols-[6rem_1fr_2rem] sm:gap-x-8 sm:px-4 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-slot text-5xl leading-none text-royal sm:text-6xl">{day}</span>
                  <span className="block text-sm font-medium">January</span>
                </span>
                <span>
                  <span className="block text-sm font-medium sm:text-base">
                    {weekday}, Module {number}
                  </span>
                  <span className="mt-1 block text-lg leading-snug font-bold sm:text-2xl">{topic}</span>
                </span>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-royal stroke-[2.5]">
                  <path d="M4 12h16" />
                  <path d="M12 4v16" className="group-open:hidden" />
                </svg>
              </summary>
              <ul className="max-w-3xl list-disc space-y-2 pr-2 pb-7 pl-[6.25rem] leading-relaxed marker:text-sky sm:pl-[10rem]">
                {covers.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
