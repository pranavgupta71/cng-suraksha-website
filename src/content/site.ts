/**
 * Every fact, link and line of home-page copy lives here.
 * Change the words below and the whole site follows. See README.md.
 */

// ------------------------------------------------------------------ settings

export const GITHUB_USERNAME = 'pranavgupta71'
export const REPO_NAME = 'cng-suraksha-website'
const PAGES_URL = `https://${GITHUB_USERNAME}.github.io/${REPO_NAME}`

/**
 * The site can live in two places. GitHub Pages serves it from a folder, and Vercel from
 * the top of its own address. Vercel sets these values while it builds, and vite.config.ts
 * writes them into the pages. With a custom domain, the next build picks that up by itself.
 */
declare const process: { env: { VERCEL?: string; VERCEL_PROJECT_PRODUCTION_URL?: string } }
const onVercel = Boolean(process.env.VERCEL)
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const BASE_PATH = onVercel ? '' : `/${REPO_NAME}`
export const SITE_URL = onVercel && vercelDomain ? `https://${vercelDomain}` : PAGES_URL
/** Named on the Privacy page, because the host may keep server logs. */
export const HOST = onVercel
  ? { name: 'Vercel', company: 'Vercel' }
  : { name: 'GitHub Pages', company: 'GitHub' }

/** Set to false to remove the founder from the About page. */
export const SHOW_FOUNDER = true

export const CONTACT_EMAIL = 'info@assetplusconsulting.com'

// --------------------------------------------------------------------- links

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.apc.cng.suraksha'
export const WEB_APP_URL = 'https://cngsuraksha.in/queue/'
export const APP_PRIVACY_URL = 'https://cngsuraksha.in/privacy.php'
export const PESO_CENTRES_URL =
  'https://www.peso.gov.in/web/index.php/en/approved-cng-cylinders-testing-station'

export const COMPANY = 'AssetPlus Consulting Pvt Ltd'
export const DISCLAIMER =
  'CNG Suraksha uses data from VAHAN and PESO. It is not a government website. Always follow your station’s instructions.'

// ------------------------------------------------------------------- sources

export type SourceId =
  'mis' | 'vehicles' | 'share' | 'rules' | 'centres' | 'presentation' | 'play' | 'policy'

export interface Source {
  id: SourceId
  title: string
  publisher: string
  date?: string
  url: string
  supports: string
}

/** The order here is the footnote number used across the site. */
export const sources: Source[] = [
  {
    id: 'mis',
    title: 'City Gas Distribution MIS report',
    publisher: 'PNGRB, the Petroleum and Natural Gas Regulatory Board',
    date: '30 September 2026',
    url: 'https://www.pngrb.gov.in/data-bank/20260930-CGD-MIS-Report.pdf',
    supports: 'India had 9,266 CNG stations in September 2026.',
  },
  {
    id: 'vehicles',
    title: 'Press release on CNG growth',
    publisher: 'PNGRB, the Petroleum and Natural Gas Regulatory Board',
    date: '27 August 2025',
    url: 'https://pngrb.gov.in/pdf/press-note/20250827_PR.pdf',
    supports:
      'India had about 81.95 lakh CNG vehicles in March 2025, up from 58.61 lakh in March 2023.',
  },
  {
    id: 'share',
    title: 'CNG share of passenger-vehicle sales in FY2026',
    publisher: 'Autocar India',
    url: 'https://www.autocarindia.com/car-news-amp/cng-surges-past-diesel-in-fy2026-439383',
    supports: 'CNG made up close to 22% of passenger-vehicle sales in FY2026.',
  },
  {
    id: 'rules',
    title: 'Gas Cylinders Rules, 2016',
    publisher: 'PESO, the Petroleum and Explosives Safety Organisation',
    url: 'https://www.peso.gov.in/web/index.php/en/gas-cylinder-rules-2016',
    supports:
      'Rule 35: a cylinder must be tested within its set period before it is filled. Rule 36: a cylinder that does not pass is taken out of use.',
  },
  {
    id: 'centres',
    title: 'Approved CNG cylinder testing stations',
    publisher: 'PESO, the Petroleum and Explosives Safety Organisation',
    url: PESO_CENTRES_URL,
    supports: 'The official list of stations that may test and stamp CNG cylinders.',
  },
  {
    id: 'presentation',
    title: 'PESO presentation, hosted by PNGRB',
    publisher: 'PESO, the Petroleum and Explosives Safety Organisation',
    date: '6 March 2025',
    url: 'https://pngrb.gov.in/pdf/press-note/20250306_PESO.pdf',
    supports: 'CNG vehicle cylinders are re-tested every 3 years under Rule 35.',
  },
  {
    id: 'play',
    title: 'CNG Suraksha on Google Play',
    publisher: 'Google Play',
    url: PLAY_STORE_URL,
    supports: 'The Android app, its price and its data-safety listing.',
  },
  {
    id: 'policy',
    title: 'CNG Suraksha app privacy policy',
    publisher: 'AssetPlus',
    url: APP_PRIVACY_URL,
    supports: 'What the app collects, and why.',
  },
]

export const sourceNumber = (id: SourceId) => sources.findIndex((s) => s.id === id) + 1

// ---------------------------------------------------------------- home: hero

export const hero = {
  eyebrow: 'CNG Suraksha',
  headline: ['Every cylinder.', 'Checked before it’s filled.'],
  subtext:
    'One scan tells the station attendant if your vehicle’s CNG cylinder is certified to be filled. The answer takes seconds.',
  sceneText:
    'A slow aerial view of a CNG station. Cars and auto-rickshaws wait beside the pumps under a wide white roof.',
}

// --------------------------------------------------------------- home: scale

export interface Stat {
  value: number
  decimals: number
  prefix?: string
  suffix?: string
  spoken: string
  label: string
  source: SourceId
}

export const scale = {
  headline: 'CNG moves more of India every year.',
  lead: 'CNG is short for compressed natural gas. It runs autos, cabs and family cars across the country.',
  stats: [
    {
      value: 9266,
      decimals: 0,
      spoken: '9,266',
      label: 'CNG stations in India, as of September 2026',
      source: 'mis',
    },
    {
      value: 81.95,
      decimals: 2,
      suffix: ' lakh',
      spoken: 'About 81.95 lakh',
      label: 'CNG vehicles by March 2025, up from 58.61 lakh two years before',
      source: 'vehicles',
    },
    {
      value: 22,
      decimals: 0,
      prefix: '~',
      suffix: '%',
      spoken: 'About 22%',
      label: 'of new cars sold in FY2026 run on CNG',
      source: 'share',
    },
  ] satisfies Stat[],
}

// -------------------------------------------------------------- home: inside

export const inside = {
  eyebrow: 'What is in your car',
  headline: 'A cylinder that works hard, out of sight.',
  beats: [
    {
      title: 'About 200 bar of pressure.',
      body: 'That is roughly 200 times the air pressure around you. It lets a small cylinder carry enough gas for your day.',
    },
    {
      title: 'Metal under pressure ages.',
      body: 'It happens slowly, over years of use. Wear and corrosion can begin where you can’t see them.',
    },
    {
      title: 'So the law says: test it every 3 years.',
      body: 'Rule 35 of the Gas Cylinders Rules, 2016 says a cylinder must be tested on time before it is filled again.',
      source: 'rules' as SourceId,
    },
  ],
  drawingText:
    'Line drawing of a CNG cylinder, partly cut away to show its thick wall and the gas inside. A gauge reads 200 bar. A close-up shows the wall. A plate on the side shows the last test date and the next one, 3 years later.',
}

// ----------------------------------------------------------- home: hydrotest

export const why = {
  eyebrow: 'Why it needs testing',
  headline: 'One test. Three years of confidence.',
  body: 'A hydro test puts the cylinder under pressure with water, without damaging it. It looks for leaks, weak spots and corrosion. A cylinder that passes gets a dated certificate, and one that doesn’t is taken out of use.',
  cards: [
    {
      icon: 'search',
      title: 'Finds what you can’t see',
      body: 'It catches hidden cracks and corrosion early.',
    },
    {
      icon: 'people',
      title: 'Looks after people',
      body: 'It helps keep your family and the attendant safe.',
    },
    {
      icon: 'document',
      title: 'Keeps you within the rules',
      body: 'A valid test is what the Gas Cylinders Rules, 2016 ask for.',
      source: 'rules' as SourceId,
    },
    {
      icon: 'pin',
      title: 'Easy to find',
      body: 'PESO, the Petroleum and Explosives Safety Organisation, lists every approved test centre.',
      link: { label: 'Find a test centre', url: PESO_CENTRES_URL },
    },
  ],
} as const

// --------------------------------------------------------- home: certificate

export const protects = {
  eyebrow: 'What a valid certificate protects',
  headline: 'You can’t see inside a cylinder. A test can.',
  body: 'Ageing metal and corrosion don’t show on the outside. A test is the only way to know that a cylinder is still fit for use.',
  people: [
    { who: 'The driver', why: 'who starts every trip with it on board.' },
    { who: 'The family', why: 'sitting just in front of it.' },
    { who: 'The attendant', why: 'holding the nozzle, many times a day.' },
  ],
  plate:
    'Is the cylinder plate written by hand? Then its history can’t be confirmed, so it can’t be verified.',
  closing: ['A test every 3 years.', 'A check in seconds at every fill.'],
}

// --------------------------------------------------------- home: how it works

export const how = {
  eyebrow: 'How CNG Suraksha works',
  headline: 'Five steps. A few seconds.',
  lead: 'Follow one real truck through a check.',
  steps: [
    {
      id: 'plate',
      short: 'Plate',
      title: 'Scan the plate',
      body: 'The attendant points a phone at the number plate, and the camera reads it. This is called ANPR, or automatic number plate recognition.',
      screens: [
        {
          image: 'app/anpr-capture',
          alt: 'The app’s camera screen. A yellow number plate, HR38 AC5765, sits inside the scan box.',
        },
      ],
    },
    {
      id: 'rc',
      short: 'RC',
      title: 'Check the RC',
      body: 'The app looks up the RC, or registration certificate, on VAHAN, the national vehicle registry. It checks that the RC is endorsed for CNG.',
      screens: [
        {
          image: 'app/rc-details',
          alt: 'Vehicle details from VAHAN for truck HR38AC5765, marked CNG endorsed on RC, with 3 cylinders.',
        },
      ],
    },
    {
      id: 'cylinders',
      short: 'Cylinders',
      title: 'Check every cylinder',
      body: 'Next come PESO’s hydro-test records. Each cylinder has its own number, test date and next due date, and each one is checked.',
      screens: [
        {
          image: 'app/peso-report',
          alt: 'PESO records for three cylinders. Cylinder B2K198C-16602 is valid, with its next test due on 14 February 2028.',
        },
      ],
    },
    {
      id: 'verdict',
      short: 'Verdict',
      title: 'See the verdict',
      body: 'Every vehicle gets one clear badge. It takes about 2–⁠4 seconds.',
      screens: [
        {
          image: 'app/compliant-badge',
          alt: 'Result screen with a green tick: Compliant, CNG refilling permitted.',
        },
      ],
    },
    {
      id: 'fill',
      short: 'Fill',
      title: 'Know what to do',
      body: 'Green means go ahead. Red means the cylinder needs its certificate sorted out first.',
      screens: [
        {
          image: 'app/compliant-badge',
          alt: 'Green result: Compliant, CNG refilling permitted.',
        },
        {
          image: 'app/non-compliant-badge',
          alt: 'Red result for another vehicle: Not compliant. At least one cylinder is past its next test date.',
        },
      ],
    },
  ],
  record: {
    title: 'Vehicle record',
    plate: 'HR38AC5765',
    rc: [
      ['Fuel on RC', 'CNG endorsed'],
      ['Vehicle', 'Truck, 3 cylinders'],
    ],
    cylinder: [
      ['Cylinder', 'B2K198C-16602'],
      ['Certificate', 'G94251/2025/3818'],
      ['Tested', '15/02/2025'],
      ['Next due', '14/02/2028'],
    ],
  },
}

// --------------------------------------------------------------- home: queue

export type Status = 'ok' | 'stop' | 'wait'

export const queue = {
  eyebrow: 'Many cars, no waiting',
  headline: 'Scan one. Move to the next.',
  body: 'Checks run in the background, many at the same time. Each one takes about 2–⁠4 seconds, so the line keeps moving.',
  /**
   * Results match the app’s own screens. Plates that are not compliant are masked.
   * `doneAt` is how far through the scene (0 to 1) each check finishes.
   */
  rows: [
    { plate: 'DL1ZC0562', result: 'ok', doneAt: 0.2 },
    { plate: 'DL1PD0007', result: 'ok', doneAt: 0.42 },
    { plate: 'HR87F••••', result: 'stop', doneAt: 0.31 },
    { plate: 'UP16KT8415', result: 'ok', doneAt: 0.64 },
    { plate: 'DL9CAY6001', result: 'ok', doneAt: 0.53 },
    { plate: 'UP14TT4970', result: 'ok', doneAt: 0.8 },
  ] satisfies { plate: string; result: Status; doneAt: number }[],
  note: 'Sample results from the app. Some plates are partly hidden.',
}

// --------------------------------------------------------------- home: rules

export type Fitting = 'company' | 'retro'
export type Age = 'under' | 'over'

export interface Rule {
  fitting: Fitting
  age: Age
  requirement: string
  checks: string[]
  ok: string
  stop?: string
}

export const rules = {
  eyebrow: 'Rules for your vehicle',
  headline: 'What does my vehicle need?',
  lead: 'Pick two options to see the rule.',
  fitting: {
    question: 'Who fitted the CNG kit?',
    options: [
      { value: 'company', label: 'Company-fitted', hint: 'The vehicle came with CNG' },
      { value: 'retro', label: 'Retro-fitted', hint: 'CNG was added later' },
    ],
  },
  age: {
    question: 'How old is it?',
    options: [
      { value: 'under', label: 'Under 3 years' },
      { value: 'over', label: 'Over 3 years' },
    ],
  },
  matrix: [
    {
      fitting: 'company',
      age: 'under',
      requirement: 'No hydro-test certificate needed yet.',
      checks: ['New, factory-fitted vehicles are exempt for the first 3 years.'],
      ok: 'You can fill up.',
    },
    {
      fitting: 'company',
      age: 'over',
      requirement: 'You need a valid hydro-test certificate.',
      checks: [
        'Keep it on paper, or have it on the PESO website.',
        'The last test date and the manufacturing date are checked.',
      ],
      ok: 'Certificate is valid. You can fill up.',
      stop: 'Certificate is not available. Get the cylinder tested first.',
    },
    {
      fitting: 'retro',
      age: 'under',
      requirement: 'You need valid installation papers.',
      checks: [
        'The papers from your kit installation are checked.',
        'The details on the cylinder plate must be readable and verifiable.',
      ],
      ok: 'Papers and plate check out. You can fill up.',
      stop: 'Papers or plate can’t be verified. Sort these out first.',
    },
    {
      fitting: 'retro',
      age: 'over',
      requirement: 'You need a valid PESO hydro-test certificate.',
      checks: [
        'Keep it on paper, or have it on the PESO website.',
        'The last test date and the manufacturing date are checked.',
      ],
      ok: 'Certificate is valid. You can fill up.',
      stop: 'Certificate is not available. Get the cylinder tested first.',
    },
  ] as Rule[],
  always: 'No PESO certificate + handwritten plate = no CNG.',
  alwaysNote: 'This applies to every vehicle, whatever its age.',
}

// ------------------------------------------------------------ home: stations

export const stations = {
  eyebrow: 'For stations and utilities',
  headline: 'One clear view of every check.',
  body: 'Station managers and CGD companies (city gas distribution) see every result in one web portal.',
  tiles: [
    {
      id: 'filters',
      title: 'Find any check',
      body: 'Filter by area, station, date, vehicle type or cylinder age.',
      image: 'app/portal-filters',
      alt: 'Web portal filters for area, station, dates, vehicle type, PESO compliance, number of cylinders and cylinder ageing.',
    },
    {
      id: 'sticker',
      title: 'Print a sticker',
      body: 'Compliant vehicles can get a printed sticker as proof.',
      image: 'app/sticker-button',
      alt: 'App buttons: Load original PESO report, View RC details, Print cylinder sticker.',
    },
    {
      id: 'kpi',
      title: 'Know the count',
      body: 'Total, compliant and non-compliant, updated as you work.',
      image: 'app/kpi-counts',
      alt: 'Counters showing 8 vehicles in total, 3 compliant and 3 non-compliant.',
    },
    {
      id: 'peso',
      title: 'Open the certificate',
      body: 'See the PESO test record for every cylinder in one tap.',
      image: 'app/peso-certificate',
      alt: 'PESO report for vehicle DL1PD0012 listing seven cylinders, each with its test date and next due date.',
    },
    {
      id: 'audit',
      title: 'A record of every check',
      body: 'Each one is saved with its time and place.',
      image: 'app/audit-trail',
      alt: 'Saved details for HR38AC5765 with place, time and a Compliant result. Personal details are hidden.',
    },
    {
      id: 'export',
      title: 'Take it with you',
      body: 'Export records to Excel or PDF.',
      image: 'app/portal-export',
      alt: 'Search box with Download Excel and Download PDF buttons.',
    },
  ],
}

// --------------------------------------------------------------- home: story

export const story = {
  eyebrow: 'Our story',
  headline: 'Built by people who know gas.',
  milestones: [
    {
      when: '2018',
      title: 'Working with gas utilities',
      body: 'AssetPlus Consulting begins serving gas utilities with decision science and data analytics.',
    },
    {
      when: '2019',
      title: 'First pilot',
      body: 'CNG Suraksha runs its first pilot at Meerut, with GAIL Gas.',
    },
    {
      when: '2024',
      title: 'NITI Aayog and ISGF',
      body: 'Recognised for CNG station work: preventing station dry-outs, and connected (IoT) CNG stations.',
    },
    {
      when: '2026',
      title: 'More cities',
      body: 'Pilots with IGL, SGL, GGL, BPCL and MNGL. Drivers can check their own cylinder through IGL’s app.',
    },
  ],
  closing:
    'AssetPlus saw the gap in 2019. Today, safety checks that once took paperwork take seconds.',
  founder: {
    name: 'Sumit Gupta',
    role: 'Founder and CEO',
    body: 'Earlier with IOCL (Indian Oil), and a former Director and Board member of Mathura CGD.',
  },
}

// ------------------------------------------------------------ home: download

export const download = {
  headline: 'Safer fills start with one scan.',
  price: 'Free · Android',
  body: 'Sign in with your registered mobile number and start checking.',
  qr: 'Scan to open Google Play',
  web: 'Use the web app at cngsuraksha.in/queue',
}
