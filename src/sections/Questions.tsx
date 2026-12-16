import { FaqList } from '../components/FaqList'
import { Heading, Section } from '../components/Section'
import { Reveal } from '../motion/Reveal'

export function Questions() {
  return (
    <Section labelledBy="faq">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <Heading id="faq" title="Questions drivers ask" />
        <Reveal>
          <FaqList />
        </Reveal>
      </div>
    </Section>
  )
}
