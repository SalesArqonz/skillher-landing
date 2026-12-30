import Glimpses from './components/Glimpses.jsx'
import Hero from './components/Hero.jsx'
import Highlights from './components/Highlights.jsx'
import Registration from './components/Registration.jsx'
import StickyRegister from './components/StickyRegister.jsx'

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <Highlights />
        <Glimpses />
        <Registration />
      </main>
      <StickyRegister />
    </>
  )
}
