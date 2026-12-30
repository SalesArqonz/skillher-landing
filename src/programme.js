// Programme details from the SkillHER brochure (15-12-26). Edit them here only.
import jayshree from './assets/speaker-jayshree-navin-chandra.webp'
import mona from './assets/speaker-mona-dewan.webp'
import rana from './assets/speaker-rana-saurav-kumar-singh.webp'
import shruti from './assets/speaker-shruti-swaroop.webp'
import sujeet from './assets/speaker-sujeet-prakash.webp'

export const modules = [
  {
    day: 14,
    weekday: 'Thursday',
    number: 'I',
    topic: 'Real Estate Regulatory Framework and Compliance',
    covers: [
      'Introduction to the Real Estate (Regulation and Development) Act, 2016 (RERA) and its objectives',
      'Registration of real estate projects and agents',
      'Duties and responsibilities of promoters and agents',
      'Rights and obligations of homebuyers, allottees, promoters and developers',
      'Regulatory approvals and statutory compliances, including building permissions, commencement certificates, completion certificates, occupancy certificates and environmental clearances',
    ],
  },
  {
    day: 15,
    weekday: 'Friday',
    number: 'II',
    topic: 'Real Estate Dispute Resolution and Practical Legal Drafting',
    covers: [
      'Property ownership, title defects, possession, boundary and transfer disputes',
      'Dispute resolution under RERA, Consumer Protection Act, 2019 and other applicable laws',
      'Civil remedies, including injunctions, specific performance, declaration, cancellation of instruments and recovery of possession',
      'Arbitration, mediation, conciliation and alternative dispute resolution mechanisms',
    ],
  },
  {
    day: 16,
    weekday: 'Saturday',
    number: 'III',
    topic: 'Negotiation and Influencing Skills',
    covers: [
      'Negotiating property transactions and contracts',
      'Understanding and negotiating commercial terms',
      'Managing difficult conversations',
      'Influencing stakeholders and building consensus',
    ],
  },
  {
    day: 17,
    weekday: 'Sunday',
    number: 'IV',
    topic: 'Communication and Stakeholder Management',
    covers: [
      'Effective business communication',
      'Presentation and professional speaking skills',
      'Client management and relationship building',
      'Networking and managing diverse stakeholders',
    ],
  },
  {
    day: 18,
    weekday: 'Monday',
    number: 'V',
    topic: 'Estate and Succession Planning',
    covers: [
      'Wills, probate and intestate succession',
      'Trusts and family arrangements',
      'Succession certificates and legal heir certificates',
      'Related legal provisions',
    ],
  },
  {
    day: 19,
    weekday: 'Tuesday',
    number: 'VI',
    topic: 'Transfer Documentation',
    covers: [
      'Property transfer processes',
      'Agreements to sell, sale deeds and conveyance deeds',
      'Gift deeds, lease deeds and powers of attorney',
      'Rental documentation',
    ],
  },
  {
    day: 20,
    weekday: 'Wednesday',
    number: 'VII',
    topic: 'Project-Level Documentation',
    covers: [
      'Land aggregation and due diligence reports',
      'Joint development and collaboration agreements',
      'Construction contracts',
      'Allottee documentation and sale-related instruments',
    ],
  },
  {
    day: 21,
    weekday: 'Thursday',
    number: 'VIII',
    topic: 'Legal Due Diligence',
    covers: [
      'Due diligence processes and revenue records',
      'Legal verification and documentation review',
      'Risk assessment',
      'Identification of common legal and documentation red flags',
    ],
  },
]

export const speakers = [
  { photo: jayshree, name: 'Adv. Jayshree Navin Chandra', role: 'Senior Partner, ZEUS Law Associates' },
  { photo: mona, name: 'Ms. Mona Dewan', role: 'Managing Associate, ZEUS Law' },
  { photo: shruti, name: 'Ms. Shruti Swaroop', role: 'Founder and Managing Consultant of Embrace Consulting' },
  { photo: rana, name: 'Prof. Rana Saurav Kumar Singh', role: 'Assistant Professor (Law), MIT ADT University, Pune' },
  { photo: sujeet, name: 'Prof. Sujeet Prakash', role: 'Assistant Professor (Law), MIT ADT University, Pune' },
]

export const audience = [
  'Real estate developers',
  'Architects',
  'Students',
  'Chartered accountants',
  'Construction and property professionals',
  'Investors',
  'Brokers and agents',
  'Anyone seeking to strengthen their understanding of real estate legal documentation and due diligence',
]

export const certificate =
  'Joint participation certificate awarded by NAREDCO Mahi, MIT University and ZEUS Law'

export const GST_PERCENT = 18
export const fees = [
  { label: 'NAREDCO members', note: 'Special rate', amount: 7000 },
  { label: 'Non-members', amount: 8000 },
]
export const paymentMethods = 'UPI, NEFT, RTGS, debit card or credit card'

export const coordinator = {
  name: 'Ms. Bhanavi Saini',
  phone: '+91 95825 61335',
  email: 'bhanavi@naredco.in',
}

export const office = {
  name: 'National Real Estate Development Council',
  address: '2nd Floor, Indian Buildings Congress, Sector 6, Kama Koti Marg, R.K. Puram, New Delhi 110022',
  phones: ['011-26100285', '011-26191164'],
  email: 'mahi@naredco.in',
  website: 'www.naredco.in',
}
