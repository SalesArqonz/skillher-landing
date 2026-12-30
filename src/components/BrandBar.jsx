import mahi from '../assets/logo-naredco-mahi.webp'
import mit from '../assets/logo-mit-university.webp'
import zeus from '../assets/logo-zeus-law.webp'

/** White logo plates placed as in the video: partners left, NAREDCO Mahi hanging from the top edge. */
export default function BrandBar() {
  return (
    <header className="mx-auto flex max-w-6xl items-start justify-between gap-3 px-5 sm:px-8">
      <div className="mt-5 rounded-2xl bg-white px-2.5 pt-2 min-[360px]:px-3.5 pb-2.5 text-ink sm:mt-6 sm:px-4">
        <p className="text-center text-xs font-medium">In association with</p>
        <div className="mt-1 flex items-center gap-2 min-[360px]:gap-3">
          <img src={zeus} alt="Zeus Law" width="156" height="58" className="h-7 w-auto min-[360px]:h-8 sm:h-10" />
          <span className="h-9 w-px bg-ink/50" />
          <img src={mit} alt="MIT University, Art, Design & Technology" width="202" height="202" className="rounded-full size-9 min-[360px]:size-10 sm:size-12" />
        </div>
      </div>
      <div className="rounded-b-2xl bg-white px-2.5 pt-6 min-[360px]:px-3.5 pb-3 sm:px-5 sm:pt-8 sm:pb-4">
        <img src={mahi} alt="NAREDCO Mahi" width="366" height="172" className="h-11 w-auto min-[360px]:h-13 sm:h-[4.5rem]" />
      </div>
    </header>
  )
}
