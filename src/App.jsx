import About from './components/About.jsx'
import Fees from './components/Fees.jsx'
import Footer from './components/Footer.jsx'
import Glimpses from './components/Glimpses.jsx'
import Hero from './components/Hero.jsx'
import Highlights from './components/Highlights.jsx'
import Registration from './components/Registration.jsx'
import Schedule from './components/Schedule.jsx'
import Speakers from './components/Speakers.jsx'
import StickyRegister from './components/StickyRegister.jsx'

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <Highlights />
        <Schedule />
        <Speakers />
        <Fees />
        <About />
        <Glimpses />
        <Registration />
      </main>
      <Footer />
      <StickyRegister />
    </>
  )
}
