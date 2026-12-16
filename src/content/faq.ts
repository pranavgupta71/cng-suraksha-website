import { APP_PRIVACY_URL, COMPANY, PESO_CENTRES_URL } from './site'

export interface Faq {
  q: string
  a: string
  link?: { label: string; url: string } | { label: string; to: string }
}

/** Plain answers for drivers. Keep to facts already in site.ts. */
export const faqs: Faq[] = [
  {
    q: 'How do I know when my cylinder test is due?',
    a: 'Look at the compliance plate on your cylinder, or at your PESO certificate. The next test is due 3 years after the last one.',
    link: { label: 'Work out your date', to: '/hydrotest/#due-date' },
  },
  {
    q: 'Where do I get it tested?',
    a: 'Only at a testing station approved by PESO. Only these stations may test and stamp a CNG cylinder. PESO keeps the full list on its website.',
    link: { label: 'See the PESO list', url: PESO_CENTRES_URL },
  },
  {
    q: 'My car is new. Do I need a test?',
    a: 'Not yet, if the CNG kit was fitted by the car company and the vehicle is under 3 years old. CNG Suraksha applies this exemption by itself. After 3 years, you need a valid certificate.',
  },
  {
    q: 'My CNG kit was fitted later. What do I need?',
    a: 'For the first 3 years, keep your installation papers valid and make sure the cylinder plate can be read. After 3 years, you need a valid PESO hydro-test certificate.',
  },
  {
    q: 'What if my cylinder plate is handwritten?',
    a: 'A handwritten plate means the cylinder’s history can’t be confirmed. If there is no PESO certificate either, CNG can’t be filled. The way forward is a test at a PESO-approved station.',
  },
  {
    q: 'Will the station refuse me?',
    a: 'If the badge is green, the attendant can go ahead. If it is red, the attendant will ask you to get the cylinder certified first. Once the certificate is in place, you are ready to fill up again.',
  },
  {
    q: 'Is my data safe?',
    a: 'The app uses your number plate to look up registration and cylinder records. Its Play Store listing states that no data is shared with third parties, and its policy says data is not sold.',
    link: { label: 'Read the app’s privacy policy', url: APP_PRIVACY_URL },
  },
  {
    q: 'Who runs CNG Suraksha?',
    a: `${COMPANY}, an analytics company that has worked with gas utilities since 2018. CNG Suraksha is not a government website. It reads records from VAHAN and PESO.`,
    link: { label: 'About us', to: '/about/' },
  },
]
