// Campaign copy from the promo video and brochure. Schedule, speakers, fees and contacts are in programme.js.
import glimpse1 from './assets/glimpse-1.webp'
import glimpse2 from './assets/glimpse-2.webp'
import glimpse3 from './assets/glimpse-3.webp'
import glimpse4 from './assets/glimpse-4.webp'
import glimpse5 from './assets/glimpse-5.webp'
import glimpse6 from './assets/glimpse-6.webp'
import glimpse7 from './assets/glimpse-7.webp'
import glimpse8 from './assets/glimpse-8.webp'

export const campaign = {
  name: 'NAREDCO Mahi SkillHER',
  headline: 'A powerful learning experience for the real estate sector',
  intro:
    'An online legal series empowering women professionals and entrepreneurs with essential legal knowledge and practical skills for the real estate sector.',
  dates: '14–21 January, 2027',
  time: '6:00 PM – 7:30 PM',
  mode: 'Online Mode',
  sessionLength: '90 Min Sessions',
  highlights: ['8 modules', 'Expert-led learning', 'Practical legal insights'],
  outcomes: ['Build your legal knowledge', 'Strengthen your professional confidence'],
  backdrop: ['Your next step towards', 'learning & leadership'],
}

// Captions repeat the titles legible on the slides themselves.
export const glimpses = [
  { src: glimpse1, alt: 'A speaker on a video call' },
  { src: glimpse2, caption: 'Smart City Integration: The Future of Real Estate' },
  { src: glimpse3, caption: 'Registration, Roles & Responsibilities of Real Estate Agents' },
  { src: glimpse4, caption: 'Compulsory Registration of Real Estate Project' },
  { src: glimpse5, caption: 'Funding Options in the Indian Real Estate Sector' },
  { src: glimpse6, caption: 'Agencies Involved' },
  { src: glimpse7, caption: 'Agent, one of the key stakeholders along with Allottees and Promoters' },
  { src: glimpse8, alt: 'A speaker on a video call' },
]
