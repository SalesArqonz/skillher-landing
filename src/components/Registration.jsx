import skyline from '../assets/skyline.webp'
import { campaign } from '../content.js'
import { CalendarIcon, SessionIcon } from './Icons.jsx'
import RegistrationForm from './RegistrationForm.jsx'

/** The video's closing card, with the form taking the place of its QR code. */
export default function Registration() {
  return (
    <section id="register" aria-labelledby="register-title" className="relative isolate overflow-hidden bg-royal">
      <img
        src={skyline}
        alt=""
        width="1080"
        height="402"
        loading="lazy"
        className="absolute inset-x-0 bottom-0 -z-10 h-auto w-full [mask-image:linear-gradient(transparent,#000_35%)]"
      />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-5 pt-16 pb-40 sm:px-8 md:grid-cols-2 lg:gap-20 lg:pt-24 lg:pb-56">
        <div>
          <h2 id="register-title" className="font-slot text-[clamp(2.75rem,14vw,3.25rem)] md:text-[clamp(3.25rem,8vw,6rem)] leading-[0.95] tracking-[0.04em]">
            BOOK YOUR SLOT TODAY
          </h2>
          <dl className="mt-8 space-y-6 text-xl min-[360px]:text-2xl lg:text-3xl">
            <div className="flex items-center gap-5">
              <dt className="shrink-0">
                <span className="sr-only">Dates</span>
                <CalendarIcon size={56} />
              </dt>
              <dd className="font-bold">{campaign.dates}</dd>
            </div>
            <div className="flex items-center gap-5">
              <dt className="shrink-0">
                <span className="sr-only">Format</span>
                <SessionIcon size={56} />
              </dt>
              <dd>
                <span className="block font-bold">{campaign.mode}</span>
                <span className="block">{campaign.sessionLength}</span>
                <span className="block">{campaign.time}</span>
              </dd>
            </div>
          </dl>
        </div>
        <RegistrationForm />
      </div>
    </section>
  )
}
