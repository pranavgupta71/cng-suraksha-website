import { DueDate } from '../components/DueDate'
import { FaqList } from '../components/FaqList'
import { PageHero } from '../components/PageHero'
import { Picture } from '../components/Picture'
import { Heading, Section } from '../components/Section'
import { Cite, More } from '../components/links'
import { faqs } from '../content/faq'
import { PESO_CENTRES_URL } from '../content/site'
import { Reveal, Stagger } from '../motion/Reveal'
import { RulesPicker } from '../sections/Rules'
import { Footnotes } from '../sections/Scale'

const basics = [
  {
    title: 'What it checks',
    body: 'Leaks, weak spots and corrosion, without damaging the cylinder. “Hydro” means water: the cylinder is put under its test pressure with water.',
  },
  {
    title: 'Who can do it',
    body: 'Only a testing station approved by PESO, the Petroleum and Explosives Safety Organisation. Only these stations may test and stamp a cylinder.',
  },
  {
    title: 'What you get',
    body: 'A dated certificate in PESO’s records, good for 3 years. A cylinder that doesn’t pass is taken out of use.',
  },
]

const fields = [
  ['Test date', 'The day this cylinder was last tested.'],
  ['Next test due date', 'Get the next test done by this day. It is 3 years after the last one.'],
  ['Cylinder specification', 'The Indian standard it was made to, such as IS:15490.'],
  ['Cylinder number', 'Stamped on the metal. It must match your certificate.'],
  ['Manufacturing date', 'When the cylinder was made.'],
]

export default function Hydrotest() {
  return (
    <>
      <PageHero
        eyebrow="Hydro test"
        title="The cylinder test, in plain words."
        media={
          <div className="overflow-hidden rounded-card">
            <Picture
              eager
              name="stills/attendant-cylinder"
              sizes="(min-width: 1024px) 40vw, 90vw"
              alt="Still from the CNG Suraksha film: an attendant holds a green CNG cylinder beside an open car boot."
              className="aspect-[4/5] h-auto max-h-[560px] w-full object-cover object-[50%_38%]"
            />
          </div>
        }
      >
        <p>
          Your CNG cylinder holds gas at about 200 bar. A hydro test every 3 years shows that it is
          still strong enough for the job.
          <Cite id="rules" />
        </p>
      </PageHero>

      <Section tone="paper2" labelledBy="what">
        <div className="wrap">
          <Heading id="what" title="What is a hydro test?" />
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            <Stagger item="li" itemClassName="border-t border-line pt-6">
              {basics.map((b) => (
                <div key={b.title}>
                  <h3 className="text-title">{b.title}</h3>
                  <p className="mt-2 text-fg-2">{b.body}</p>
                </div>
              ))}
            </Stagger>
          </ul>
          <div className="mt-12">
            <More href={PESO_CENTRES_URL}>Find a PESO-approved test centre</More>
          </div>
          <div className="mt-20">
            <DueDate />
          </div>
        </div>
      </Section>

      <Section labelledBy="read">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div>
            <Heading id="read" title="Read your certificate" />
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {fields.map(([term, meaning]) => (
                <div key={term} className="py-4">
                  <dt className="font-semibold">{term}</dt>
                  <dd className="text-fg-2">{meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Reveal
            media
            className="overflow-hidden rounded-card border border-line bg-card lg:sticky lg:top-24"
          >
            <Picture
              name="app/peso-certificate"
              sizes="(min-width: 1024px) 700px, 90vw"
              alt="PESO certificate in the app. Test date 20/06/2025, next test due date 19/06/2028, cylinder specification IS:15490, manufacturing date 10/06/2013."
              className="h-auto w-full max-md:aspect-square max-md:object-cover max-md:object-right"
            />
          </Reveal>
        </div>
      </Section>

      <Section tone="paper2" labelledBy="rules">
        <div className="wrap">
          <Heading id="rules" title="What does my vehicle need?">
            It depends on who fitted the CNG kit, and how old it is.
          </Heading>
          <div className="mt-14">
            <RulesPicker />
          </div>
        </div>
      </Section>

      <Section labelledBy="faq">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <Heading id="faq" title="Common questions" />
          <FaqList items={faqs.slice(0, 5)} />
        </div>
        <div className="wrap mt-16">
          <Footnotes ids={['rules', 'centres']} />
        </div>
      </Section>
    </>
  )
}
