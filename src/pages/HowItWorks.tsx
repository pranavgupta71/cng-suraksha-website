import type { ReactNode } from 'react'
import { FilmTile } from '../components/FilmTile'
import { PageHero } from '../components/PageHero'
import { Phone, Picture } from '../components/Picture'
import { Heading, Section } from '../components/Section'
import { StatusBadge } from '../components/Status'
import type { Status } from '../content/site'
import { Reveal, Stagger } from '../motion/Reveal'
import { Download } from '../sections/Download'

interface ChapterProps {
  title: string
  children: ReactNode
  screen: { name: string; alt: string }
  flip?: boolean
}

function Chapter({ title, children, screen, flip }: ChapterProps) {
  return (
    <li className="grid items-center gap-12 py-14 md:grid-cols-2 md:gap-20">
      <Reveal className={flip ? 'md:order-2' : ''}>
        <h3 className="text-headline">{title}</h3>
        <div className="mt-4 max-w-[44ch] space-y-4 text-body-l text-fg-2">{children}</div>
      </Reveal>
      <Reveal media index={1} className="flex justify-center [--phone-w:min(290px,70vw)]">
        <Phone name={screen.name} alt={screen.alt} />
      </Reveal>
    </li>
  )
}

const checks = [
  {
    title: 'VAHAN',
    what: 'The national vehicle registry',
    items: [
      'The RC (registration certificate) is endorsed for CNG',
      'Fuel type',
      'Vehicle type',
      'Registration date',
    ],
  },
  {
    title: 'PESO',
    what: 'Petroleum and Explosives Safety Organisation, hydro-test records',
    items: [
      'Cylinder number and make',
      'Last test date and next due date',
      'Specification, such as IS:15490',
      'Certificate number and testing station',
    ],
  },
]

const verdicts: { status: Status; means: string; next: string }[] = [
  {
    status: 'ok',
    means: 'The last hydro test is less than 3 years old, and every fitted cylinder is verified.',
    next: 'Go ahead and fill.',
  },
  {
    status: 'stop',
    means:
      'The hydro test is out of date, the cylinder is not in PESO’s records, or the kit is not authorised.',
    next: 'Don’t attach the nozzle. Ask the driver to get the cylinder certified first.',
  },
  {
    status: 'wait',
    means: 'The check is still running. This usually takes 2–⁠4 seconds.',
    next: 'Wait for the badge to change before attaching the nozzle.',
  },
]

export default function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From number plate to verdict, in seconds."
        media={<FilmTile />}
      >
        <p>
          The station attendant scans a vehicle before filling it. CNG Suraksha checks the official
          records and shows one clear answer. Here is every step.
        </p>
      </PageHero>

      <Section tone="paper2" labelledBy="steps">
        <div className="wrap">
          <Heading id="steps" title="What the attendant does" />
          <ol className="mt-6 divide-y divide-line">
            <Chapter
              title="Log in"
              screen={{
                name: 'app/login',
                alt: 'Sign-in screen with a box for a 10-digit mobile number and a Login button.',
              }}
            >
              <p>
                Open the Android app, or the web app at cngsuraksha.in/queue. Sign in with a
                registered mobile number, then tap New Verification.
              </p>
            </Chapter>
            <Chapter
              flip
              title="Scan the plate, or type it"
              screen={{
                name: 'app/verify-plate',
                alt: 'The plate number HR38AC5765, read by the camera, ready to review and edit.',
              }}
            >
              <p>
                With ANPR (automatic number plate recognition), the camera reads the plate by
                itself. The attendant checks the number and can correct it.
              </p>
              <p>If the plate is hard to read, the number can be typed in.</p>
            </Chapter>
            <Chapter
              title="Submit, and scan the next one"
              screen={{
                name: 'app/queue-processing',
                alt: 'The queue with one new vehicle marked Processing, above a New Verification button.',
              }}
            >
              <p>
                Each vehicle joins a queue and is checked in the background. The attendant doesn’t
                wait. Many vehicles are checked at the same time, in about 2–⁠4 seconds each.
              </p>
            </Chapter>
            <Chapter
              flip
              title="See the verdict"
              screen={{
                name: 'app/dashboard-queue',
                alt: 'The queue with Compliant, Non-compliant and Processing badges beside vehicles.',
              }}
            >
              <p>
                Every vehicle gets a badge. It can also show on the station’s display, so the
                attendant and the driver see the same result.
              </p>
            </Chapter>
          </ol>
        </div>
      </Section>

      <Section labelledBy="records">
        <div className="wrap">
          <Heading id="records" title="What gets checked">
            Two official records, matched to one number plate.
          </Heading>
          <ul className="mt-14 grid gap-5 md:grid-cols-2">
            <Stagger item="li">
              {checks.map((check) => (
                <div
                  key={check.title}
                  className="h-full rounded-card border border-line bg-card p-8"
                >
                  <h3 className="text-headline">{check.title}</h3>
                  <p className="mt-1 text-fg-2">{check.what}</p>
                  <ul className="mt-6 divide-y divide-line border-t border-line">
                    {check.items.map((item) => (
                      <li key={item} className="py-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Stagger>
          </ul>
          <Reveal as="p" className="mt-10 max-w-[640px] text-body-l text-fg-2">
            New, factory-fitted vehicles don’t need a hydro test for their first 3 years. CNG
            Suraksha applies this exemption by itself.
          </Reveal>
        </div>
      </Section>

      <Section tone="paper2" labelledBy="badges">
        <div className="wrap">
          <Heading id="badges" title="What each badge means" />
          <ul className="mt-14 grid gap-5 lg:grid-cols-3">
            <Stagger item="li">
              {verdicts.map((v) => (
                <div key={v.status} className="flex h-full flex-col rounded-card bg-card p-8">
                  <h3>
                    <StatusBadge status={v.status} />
                  </h3>
                  <p className="mt-6 text-title">{v.next}</p>
                  <p className="mt-3 text-fg-2">{v.means}</p>
                </div>
              ))}
            </Stagger>
          </ul>
        </div>
      </Section>

      <Section labelledBy="report">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <Heading id="report" title="One tap to the full report">
            <p>
              Open a report to see each active cylinder and its official PESO hydro-test
              certificate. This bus has seven cylinders, and each one has its own dates.
            </p>
            <p className="mt-4">
              Compliant vehicles can get a printed sticker. Every check is saved with its time and
              place.
            </p>
          </Heading>
          <Reveal media className="overflow-hidden rounded-card border border-line bg-card">
            <Picture
              name="app/peso-certificate"
              sizes="(min-width: 1024px) 700px, 90vw"
              alt="PESO report for vehicle DL1PD0012. Seven cylinders are listed, tested in June 2025 and due in June 2028. The certificate shows specification IS:15490."
              className="h-auto w-full"
            />
          </Reveal>
        </div>
      </Section>
      <Download />
    </>
  )
}
