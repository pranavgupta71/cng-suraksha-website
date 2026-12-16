import { PageHero } from '../components/PageHero'
import { External } from '../components/links'
import { COMPANY, sources } from '../content/site'

export default function Sources() {
  return (
    <>
      <PageHero title="Where our facts come from">
        <p>
          Every public number and rule on this site links back to one of these pages. The small
          numbers in the text match this list.
        </p>
      </PageHero>
      <section className="tone-paper pb-(--section-y)" aria-label="Source list">
        <div className="wrap">
          <ol className="max-w-[980px] border-t border-line">
            {sources.map((s, i) => (
              <li
                key={s.id}
                id={s.id}
                className="grid scroll-mt-24 gap-x-8 gap-y-1 border-b border-line py-7 target:bg-[#eef6e4] sm:grid-cols-[2.5rem_1fr]"
              >
                <span className="text-title text-accent" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h2 className="text-title">
                    <External href={s.url}>{s.title}</External>
                  </h2>
                  <p className="mt-1 text-caption text-fg-2">
                    {s.publisher}
                    {s.date && `. ${s.date}`}
                  </p>
                  <p className="mt-2">{s.supports}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-14 max-w-[680px] space-y-4 text-fg-2">
            <h2 className="text-title text-fg">About the product</h2>
            <p>
              Steps, screens, badges and milestones come from the CNG Suraksha user guide, operating
              procedure and presentation provided by {COMPANY}. Personal details in the screens are
              hidden.
            </p>
            <p>
              The figure of about 200 bar is general engineering background for CNG vehicle
              cylinders in India.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
