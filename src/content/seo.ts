import { COMPANY, CONTACT_EMAIL, PLAY_STORE_URL, SITE_URL } from './site'

export interface RouteMeta {
  path: string
  title: string
  description: string
}

/** One entry per route. The build writes a real HTML file for each. */
export const routeMeta = {
  home: {
    path: '/',
    title: 'CNG Suraksha: check any CNG cylinder in seconds',
    description:
      'CNG Suraksha tells the station attendant, in seconds, if a vehicle’s CNG cylinder is certified to be filled. It checks VAHAN and PESO records.',
  },
  how: {
    path: '/how-it-works/',
    title: 'How it works: from number plate to verdict | CNG Suraksha',
    description:
      'See how one scan of a number plate checks the RC on VAHAN and every cylinder on PESO, and gives a clear verdict in about 2–4 seconds.',
  },
  hydrotest: {
    path: '/hydrotest/',
    title: 'CNG hydro test explained: due dates and rules | CNG Suraksha',
    description:
      'What a CNG cylinder hydro test is, when yours is due, how to read the certificate, and where to find a PESO-approved test centre.',
  },
  stations: {
    path: '/for-stations/',
    title: 'For CNG stations and gas utilities | CNG Suraksha',
    description:
      'Check many vehicles at once, show the verdict at the station, and see every record in one web portal with filters, counts and exports.',
  },
  about: {
    path: '/about/',
    title: 'Our story: AssetPlus and CNG Suraksha',
    description:
      'AssetPlus Consulting has served gas utilities since 2018. Read how CNG Suraksha grew from a first pilot in Meerut to pilots in more cities.',
  },
  sources: {
    path: '/sources/',
    title: 'Sources for every fact on this site | CNG Suraksha',
    description:
      'Links to the PNGRB, PESO, Autocar India and Google Play pages behind each number and rule on the CNG Suraksha website.',
  },
  privacy: {
    path: '/privacy/',
    title: 'Privacy in plain words | CNG Suraksha',
    description:
      'What the CNG Suraksha app collects, what it is used for, who it is shared with, and what this website stores about you. In plain words.',
  },
  notFound: {
    path: '/404',
    title: 'Page not found | CNG Suraksha',
    description: 'This page does not exist. Go back to the CNG Suraksha home page.',
  },
} satisfies Record<string, RouteMeta>

export type RouteKey = keyof typeof routeMeta

export const canonical = (path: string) => `${SITE_URL}${path}`

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#assetplus`,
      name: COMPANY,
      description: 'A decision science company for utilities.',
      email: CONTACT_EMAIL,
      logo: `${SITE_URL}/assets/brand/assetplus.png`,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'CNG Suraksha',
      operatingSystem: 'Android',
      applicationCategory: 'UtilitiesApplication',
      description: routeMeta.home.description,
      url: `${SITE_URL}/`,
      installUrl: PLAY_STORE_URL,
      image: `${SITE_URL}/og.png`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      publisher: { '@id': `${SITE_URL}/#assetplus` },
    },
  ],
}
