import { Picture } from '../components/Picture'
import { Heading, Section } from '../components/Section'
import { More } from '../components/links'
import { stations } from '../content/site'
import { Reveal } from '../motion/Reveal'

/** Columns out of 12, and whether the picture runs off the tile's edge. */
const layout: Record<string, { span: string; bleed?: boolean; sizes: string }> = {
  filters: {
    span: 'md:col-span-2 lg:col-span-8',
    bleed: true,
    sizes: '(min-width: 1024px) 850px, 94vw',
  },
  sticker: { span: 'lg:col-span-4', sizes: '(min-width: 1024px) 360px, 86vw' },
  kpi: { span: 'md:col-span-2 lg:col-span-12', sizes: '(min-width: 600px) 560px, 86vw' },
  peso: {
    span: 'lg:col-span-5 lg:row-span-2',
    bleed: true,
    sizes: '(min-width: 1024px) 700px, 94vw',
  },
  audit: {
    span: 'md:col-span-2 lg:col-span-7',
    bleed: true,
    sizes: '(min-width: 1024px) 740px, 94vw',
  },
  export: {
    span: 'md:col-span-2 lg:col-span-7',
    sizes: '(min-width: 1024px) 680px, 86vw',
  },
}

export function Bento() {
  return (
    <ul className="grid grid-flow-row-dense grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
      {stations.tiles.map((tile, i) => {
        const { span, bleed, sizes } = layout[tile.id] ?? { span: '', sizes: '90vw' }
        return (
          <Reveal key={tile.id} as="li" media index={i % 2} className={`min-w-0 ${span}`}>
            <div className={`tile tile-${tile.id}`}>
              <div className="tile-copy">
                <h3 className="text-title">{tile.title}</h3>
                <p className="mt-1.5 text-fg-2">{tile.body}</p>
              </div>
              <div className={`tile-art ${bleed ? 'tile-bleed' : ''}`}>
                <div className="framed">
                  <Picture name={tile.image} alt={tile.alt} sizes={sizes} />
                </div>
              </div>
            </div>
          </Reveal>
        )
      })}
    </ul>
  )
}

export function Stations() {
  return (
    <Section tone="paper2" labelledBy="stations">
      <div className="wrap">
        <Heading id="stations" eyebrow={stations.eyebrow} title={stations.headline}>
          {stations.body}
        </Heading>
        <div className="mt-16">
          <Bento />
        </div>
        <p className="mt-10">
          <More to="/for-stations/">See what stations get</More>
        </p>
      </div>
    </Section>
  )
}
