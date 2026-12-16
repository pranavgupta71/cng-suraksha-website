import { LineIcon } from '../components/Icon'
import { Heading, Section } from '../components/Section'
import { Cite, More } from '../components/links'
import { why } from '../content/site'
import { Stagger } from '../motion/Reveal'

export function Why() {
  return (
    <Section labelledBy="why">
      <div className="wrap">
        <Heading id="why" eyebrow={why.eyebrow} title={why.headline}>
          {why.body}
          <Cite id="rules" />
        </Heading>
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Stagger item="li">
            {why.cards.map((card) => (
              <div
                key={card.title}
                className="flex h-full flex-col rounded-card border border-line bg-card p-7"
              >
                <span className="text-accent">
                  <LineIcon name={card.icon} />
                </span>
                <h3 className="mt-8 text-title">{card.title}</h3>
                <p className="mt-2 text-fg-2">
                  {card.body}
                  {'source' in card && <Cite id={card.source} />}
                </p>
                {'link' in card && (
                  <p className="mt-auto pt-5">
                    <More href={card.link.url}>{card.link.label}</More>
                  </p>
                )}
              </div>
            ))}
          </Stagger>
        </ul>
      </div>
    </Section>
  )
}
