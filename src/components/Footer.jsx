import { coordinator, office } from '../programme.js'
import ContactLink from './ContactLink.jsx'

export default function Footer() {
  return (
    <footer className="bg-corner">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 leading-relaxed sm:px-8 md:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-xl font-bold">Program Coordinator</h2>
          <p className="mt-2">{coordinator.name}</p>
          <p>
            <ContactLink type="tel" value={coordinator.phone} />
          </p>
          <p>
            <ContactLink type="mailto" value={coordinator.email} />
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold">{office.name}</h2>
          <address className="mt-2 max-w-md not-italic">{office.address}</address>
          <p className="mt-2 flex flex-wrap gap-x-5">
            {office.phones.map((phone) => (
              <ContactLink key={phone} type="tel" value={phone} />
            ))}
          </p>
          <p className="flex flex-wrap gap-x-5">
            <ContactLink type="mailto" value={office.email} />
            <a href={`https://${office.website}`} className="font-bold underline underline-offset-4 hover:no-underline">
              {office.website}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
