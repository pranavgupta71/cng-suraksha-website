import { Heading, Section } from '../components/Section'
import { More } from '../components/links'
import { story } from '../content/site'
import { Reveal, Stagger } from '../motion/Reveal'

export function Timeline() {
  return (
    <ol className="timeline">
      <Stagger item="li">
        {story.milestones.map((m) => (
          <div key={m.when}>
            <p className="text-headline text-accent">{m.when}</p>
            <h3 className="mt-2 text-title">{m.title}</h3>
            <p className="mt-2 max-w-[38ch] text-fg-2">{m.body}</p>
          </div>
        ))}
      </Stagger>
    </ol>
  )
}

export function Story() {
  return (
    <Section labelledBy="story">
      <div className="wrap">
        <Heading id="story" eyebrow={story.eyebrow} title={story.headline} />
        <div className="mt-16">
          <Timeline />
        </div>
        <Reveal as="p" className="mt-20 max-w-[22em] text-headline">
          {story.closing}
        </Reveal>
        <p className="mt-6">
          <More to="/about/">Read our story</More>
        </p>
      </div>
    </Section>
  )
}
