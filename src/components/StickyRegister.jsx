import { useEffect, useState } from 'react'
import RegisterButton from './RegisterButton.jsx'

/** Phone-only bar shown between the hero and the form, so REGISTER is always one tap away. */
export default function StickyRegister() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const form = document.getElementById('register')
    const update = () =>
      setVisible(
        window.scrollY > window.innerHeight &&
          form.getBoundingClientRect().top > window.innerHeight * 0.8,
      )
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-20 bg-corner p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-200 md:hidden ${visible ? '' : 'translate-y-full'}`}
    >
      <RegisterButton className="w-full" />
    </div>
  )
}
