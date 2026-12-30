import launch from '../assets/launch.webp'

export default function About() {
  return (
    <section aria-labelledby="about-title" className="bg-white text-ink">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 lg:gap-16 lg:py-28">
        <figure>
          <img
            src={launch}
            alt="Guests on stage unveiling the SkillHER skilling series"
            width="1052"
            height="498"
            loading="lazy"
            decoding="async"
            className="w-full"
          />
          <figcaption className="mt-3 leading-snug">
            SkillHER was launched by Smt. Smriti Irani, Former Hon’ble Minister for Education, Govt. of India.
          </figcaption>
        </figure>
        <div>
          <h2 id="about-title" className="type-impact text-[clamp(1.6rem,3.6vw,2.5rem)] text-royal">
            About NAREDCO Mahi
          </h2>
          <p className="mt-5 text-lg leading-relaxed">
            Mahi is the Women Wing of NAREDCO, the National Real Estate Development Council. Established in 2021, it works
            for greater participation of women in the real estate sector and allied fields, with a platform for networking,
            collaboration and mutual support.
          </p>
        </div>
      </div>
    </section>
  )
}
