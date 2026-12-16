import { Heading, Section } from '../components/Section'
import { Cite, External } from '../components/links'
import { scale, type SourceId, sourceNumber, sources } from '../content/site'
import { CountUp } from '../motion/CountUp'
import { Stagger } from '../motion/Reveal'

/** "1. PNGRB report, 30 September 2026" lines under a set of facts. */
export function Footnotes({ ids }: { ids: SourceId[] }) {
  return (
    <ul className="flex flex-wrap gap-x-8 gap-y-1 text-caption text-fg-2">
      {ids.map((id) => {
        const source = sources[sourceNumber(id) - 1]
        if (!source) return null
        return (
          <li key={id}>
            {sourceNumber(id)}.{' '}
            <External href={source.url}>
              {source.title}, {source.publisher.split(',')[0]}
            </External>
          </li>
        )
      })}
    </ul>
  )
}

export function Scale() {
  return (
    <Section labelledBy="scale">
      <div className="wrap">
        <Heading id="scale" title={scale.headline}>
          {scale.lead}
        </Heading>
        <ul className="mt-20 grid gap-14 md:grid-cols-3 md:gap-10">
          <Stagger item="li" itemClassName="border-t border-line pt-7">
            {scale.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-display-l whitespace-nowrap text-green md:max-lg:text-[40px]">
                  <span aria-hidden>
                    <CountUp {...stat} />
                  </span>
                  <span className="sr-only">{stat.spoken}</span>
                </p>
                <p className="mt-3 max-w-[24ch] text-body-l text-fg-2">
                  {stat.label}
                  <Cite id={stat.source} />
                </p>
              </div>
            ))}
          </Stagger>
        </ul>
        <div className="mt-16">
          <Footnotes ids={scale.stats.map((s) => s.source)} />
        </div>
      </div>
    </Section>
  )
}
