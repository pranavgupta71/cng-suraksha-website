import { LineIcon, type LineIconName } from '../components/Icon'
import { PageHero } from '../components/PageHero'
import { Picture } from '../components/Picture'
import { Heading, Section } from '../components/Section'
import { More } from '../components/links'
import { CONTACT_EMAIL, WEB_APP_URL } from '../content/site'
import { Reveal, Stagger } from '../motion/Reveal'
import { Bento } from '../sections/Stations'

const forecourt: { icon: LineIconName; title: string; body: string }[] = [
  {
    icon: 'queue',
    title: 'The line keeps moving',
    body: 'Attendants scan one vehicle and go to the next. Checks run side by side, in about 2–⁠4 seconds each.',
  },
  {
    icon: 'display',
    title: 'Everyone sees the same answer',
    body: 'The verdict can show on the station’s display, for the attendant and the driver.',
  },
  {
    icon: 'document',
    title: 'Every cylinder is covered',
    body: 'A truck may carry three and a bus seven. Each one is matched to its own PESO record.',
  },
  {
    icon: 'record',
    title: 'The record keeps itself',
    body: 'Each check is saved with its time and place, so you can always look back.',
  },
]

const filters = [
  'Area (GA) and station',
  'Date and time',
  'Vehicle type',
  'PESO compliance',
  'Number of cylinders',
  'Cylinder ageing',
  'User',
]

export default function ForStations() {
  return (
    <>
      <PageHero
        eyebrow="For stations and utilities"
        title="Every check, on record."
        media={
          <div className="overflow-hidden rounded-card">
            <Picture
              eager
              name="stills/attendant-queue"
              sizes="(min-width: 1024px) 40vw, 90vw"
              alt="Still from the CNG Suraksha film: an attendant looks at a phone beside a line of cars."
              className="aspect-[4/5] h-auto max-h-[560px] w-full object-cover object-[50%_30%]"
            />
          </div>
        }
      >
        <p>
          CNG Suraksha gives attendants a clear answer at the pump, and gives station managers and
          CGD (city gas distribution) companies one place to see it all.
        </p>
        <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=CNG%20Suraksha%20for%20our%20stations`}
            className="btn"
          >
            Talk to AssetPlus
          </a>
          <More href={WEB_APP_URL}>Open web app</More>
        </p>
      </PageHero>

      <Section tone="paper2" labelledBy="forecourt">
        <div className="wrap">
          <Heading id="forecourt" title="On the forecourt" />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Stagger item="li">
              {forecourt.map((f) => (
                <div key={f.title} className="h-full rounded-card bg-card p-7">
                  <span className="text-accent">
                    <LineIcon name={f.icon} />
                  </span>
                  <h3 className="mt-8 text-title">{f.title}</h3>
                  <p className="mt-2 text-fg-2">{f.body}</p>
                </div>
              ))}
            </Stagger>
          </ul>
        </div>
      </Section>

      <Section tone="forest" labelledBy="portal">
        <div className="wrap">
          <Heading id="portal" title="In the office">
            The web portal lists every check, with the answers that came back from VAHAN (the
            national vehicle registry) and PESO (which keeps the hydro-test records).
          </Heading>
          <Reveal media className="mt-14 overflow-hidden rounded-card bg-card">
            <Picture
              name="app/portal-table"
              sizes="(min-width: 1440px) 1280px, 92vw"
              alt="Portal table of checks with date, station, vehicle, type, compliance and links to cylinder details and PESO certificates. Names are hidden."
              className="h-auto w-full max-md:aspect-square max-md:object-cover max-md:object-[62%_0]"
            />
          </Reveal>
          <div className="mt-12 grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_2fr]">
            <h3 className="text-title">Filter by</h3>
            <ul className="flex flex-wrap gap-2.5">
              {filters.map((f) => (
                <li key={f} className="rounded-pill border border-line px-4 py-2">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="paper2" labelledBy="tools">
        <div className="wrap">
          <Heading id="tools" title="The tools, up close" />
          <div className="mt-14">
            <Bento />
          </div>
        </div>
      </Section>

      <Section labelledBy="start">
        <div className="reading text-center">
          <Heading id="start" title="Bring it to your stations" center>
            Pilots are running with IGL, SGL, GGL, BPCL and MNGL in 2026. Write to AssetPlus to
            bring it to your network.
          </Heading>
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=CNG%20Suraksha%20for%20our%20stations`}
              className="btn"
            >
              Talk to AssetPlus
            </a>
            <More to="/how-it-works/">See how it works</More>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
