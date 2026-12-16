import { asset } from '../asset'
import { PageHero } from '../components/PageHero'
import { Picture } from '../components/Picture'
import { Heading, Section } from '../components/Section'
import { COMPANY, CONTACT_EMAIL, SHOW_FOUNDER, story } from '../content/site'
import { Reveal, Stagger } from '../motion/Reveal'
import { Timeline } from '../sections/Story'

const stills = [
  {
    name: 'stills/field-scan',
    alt: 'Still from the CNG Suraksha film: a person in a red cap points a phone at the front of a white car.',
    caption: 'Scanning a plate.',
    position: 'object-[50%_45%]',
  },
  {
    name: 'stills/field-phone',
    alt: 'Still from the CNG Suraksha film: two hands hold a phone with a green result, in front of a car.',
    caption: 'A green result, seconds later.',
    position: 'object-[50%_100%]',
  },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title={
          <>
            <span lang="hi" className="block text-[1.25em] text-green">
              सुरक्षा
            </span>
            Suraksha means safety.
          </>
        }
      >
        <p>
          CNG Suraksha is made by {COMPANY}. The idea is simple: a cylinder’s certificate should be
          checked every time, and checking it should take seconds.
        </p>
      </PageHero>

      <Section tone="paper2" labelledBy="journey">
        <div className="wrap">
          <Heading id="journey" title="How we got here" />
          <div className="mt-16">
            <Timeline />
          </div>
          <Reveal as="p" className="mt-20 max-w-[22em] text-headline">
            {story.closing}
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="field">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Heading id="field" title="Made for a busy station">
            A station is a busy place. So the app asks for one thing, the number plate, and gives
            back one answer.
          </Heading>
          <ul className="grid grid-cols-2 gap-5">
            <Stagger item="li" media>
              {stills.map((s) => (
                <figure key={s.name}>
                  <Picture
                    name={s.name}
                    alt={s.alt}
                    sizes="(min-width: 1024px) 330px, 44vw"
                    className={`aspect-[3/4] h-auto w-full rounded-card object-cover ${s.position}`}
                  />
                  <figcaption className="mt-3 text-caption text-fg-2">{s.caption}</figcaption>
                </figure>
              ))}
            </Stagger>
          </ul>
        </div>
      </Section>

      <Section tone="paper2" labelledBy="company">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <img
              src={asset('brand/assetplus.webp')}
              width={678}
              height={168}
              alt="AssetPlus Consulting, an analytics organization"
              className="h-auto w-[260px]"
              loading="lazy"
            />
            <h2 id="company" className="mt-10 text-headline">
              A decision science company for utilities
            </h2>
            <p className="mt-4 max-w-[44ch] text-fg-2">
              AssetPlus has served gas utilities since 2018. It uses data to help city gas companies
              run their networks and stations well.
            </p>
            <p className="mt-6">
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-link">
                {CONTACT_EMAIL}
              </a>
            </p>
          </Reveal>
          {SHOW_FOUNDER && (
            <Reveal index={1} className="self-start rounded-card bg-card p-8 sm:p-10">
              <p className="text-caption text-fg-2">{story.founder.role}</p>
              <h3 className="mt-2 text-headline">{story.founder.name}</h3>
              <p className="mt-4 max-w-[44ch] text-fg-2">{story.founder.body}</p>
            </Reveal>
          )}
        </div>
      </Section>
    </>
  )
}
