import { audience, certificate, coordinator, fees, GST_PERCENT, paymentMethods } from '../programme.js'
import ContactLink from './ContactLink.jsx'
import RegisterButton from './RegisterButton.jsx'

const inr = (n) => `₹${n.toLocaleString('en-IN')}`

export default function Fees() {
  return (
    <section id="fees" className="bg-panel">
      <div className="mx-auto grid max-w-6xl gap-16 px-5 py-20 sm:px-8 md:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <h2 className="type-impact text-[clamp(1.6rem,3.6vw,2.5rem)]">Programme designed for</h2>
          <ul className="mt-8 list-disc space-y-3 pl-5 text-lg leading-snug marker:text-sky">
            {audience.map((group) => (
              <li key={group}>{group}</li>
            ))}
          </ul>
          <p className="mt-10 border-t-4 border-frame pt-5 text-xl leading-snug font-bold">{certificate}</p>
        </div>

        <div>
          <h2 className="type-impact text-[clamp(1.6rem,3.6vw,2.5rem)]">Programme fee</h2>
          <dl className="mt-8 space-y-5">
            {fees.map(({ label, note, amount }) => (
              <div key={label} className="rounded-3xl border-[3px] border-sky p-6 sm:p-7">
                <dt className="text-lg font-bold">
                  {label}
                  {note && <span className="font-normal text-white/90"> ({note.toLowerCase()})</span>}
                </dt>
                <dd className="mt-2 flex flex-wrap items-baseline gap-x-3">
                  <span className="font-slot text-6xl leading-none tracking-[0.02em] sm:text-7xl">{inr(amount)}</span>
                  <span className="text-lg font-bold">plus {GST_PERCENT}% GST</span>
                  <span className="mt-1 basis-full text-white/90">
                    {inr(Math.round((amount * (100 + GST_PERCENT)) / 100))} including GST
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 leading-relaxed text-white/90">
            Pay by {paymentMethods}. For payment details, contact the Program Coordinator, {coordinator.name}, on{' '}
            <ContactLink type="tel" value={coordinator.phone} /> or <ContactLink type="mailto" value={coordinator.email} />.
          </p>
          <RegisterButton className="mt-8 w-full sm:w-auto" />
        </div>
      </div>
    </section>
  )
}
