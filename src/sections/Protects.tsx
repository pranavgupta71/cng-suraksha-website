import { Picture } from '../components/Picture'
import { Heading, Section } from '../components/Section'
import { protects } from '../content/site'
import { Reveal, Stagger } from '../motion/Reveal'

export function Protects() {
  return (
    <Section tone="night" labelledBy="protects">
      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <Heading id="protects" eyebrow={protects.eyebrow} title={protects.headline}>
              {protects.body}
            </Heading>
            <ul className="mt-12 grid gap-6 sm:grid-cols-3">
              <Stagger item="li" itemClassName="border-t border-line pt-5">
                {protects.people.map((p) => (
                  <p key={p.who} className="text-fg-2">
                    <strong className="block text-title text-fg">{p.who}</strong>
                    {p.why}
                  </p>
                ))}
              </Stagger>
            </ul>
          </div>
          <Reveal media className="overflow-hidden rounded-card">
            <Picture
              name="stills/family-car"
              sizes="(min-width: 1024px) 40vw, 90vw"
              alt="Still from the CNG Suraksha film: a man drives while a woman and a small boy talk in the back seat."
              className="aspect-[4/5] h-auto w-full object-cover object-[50%_60%]"
            />
          </Reveal>
        </div>
        <Reveal as="p" className="mt-24 max-w-[640px] text-body-l text-fg-2">
          {protects.plate}
        </Reveal>
        <p className="mt-10 text-display-l">
          <Reveal as="span" className="block">
            {protects.closing[0]}
          </Reveal>{' '}
          <Reveal as="span" index={1} className="block text-leaf">
            {protects.closing[1]}
          </Reveal>
        </p>
      </div>
    </Section>
  )
}
