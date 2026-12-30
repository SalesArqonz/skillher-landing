import logo from '../assets/logo-skillher.webp'
import { campaign } from '../content.js'
import BrandBar from './BrandBar.jsx'
import PromoVideo from './PromoVideo.jsx'
import RegisterButton from './RegisterButton.jsx'

export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden">
      {/* Angled corner from the video frame */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 -z-10 h-64 w-[min(46rem,90vw)] bg-corner [clip-path:polygon(0_0,100%_0,0_100%)]"
      />
      <BrandBar />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-20 sm:px-8 md:grid-cols-[1.35fr_1fr] md:pt-2 md:pb-14 lg:gap-16">
        <div>
          <img
            src={logo}
            alt="NAREDCO Mahi SkillHER: Skill, Empower, Lead. A women’s leadership initiative"
            width="480"
            height="480"
            className="size-32 rounded-full md:size-24"
          />
          <h1 className="type-impact reveal-blur mt-6 md:mt-4 text-[clamp(1.6rem,8.4vw,2.75rem)] [text-shadow:3px_3px_3px_rgb(8_20_60/0.55)] md:text-[clamp(1.75rem,3.5vw,2.9rem)]">
            {campaign.headline}
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-white/90">{campaign.intro}</p>
          <p className="mt-4 text-xl font-bold">
            {campaign.dates}
            <span className="block text-lg font-normal text-white/90">
              {campaign.mode}, daily {campaign.time}
            </span>
          </p>
          <RegisterButton className="mt-6 w-full sm:w-auto" />
        </div>
        <div className="mx-auto w-full max-w-[22rem] md:max-w-[clamp(16rem,calc((100svh-10rem)*9/16),22rem)]">
          <PromoVideo />
        </div>
      </div>
    </div>
  )
}
