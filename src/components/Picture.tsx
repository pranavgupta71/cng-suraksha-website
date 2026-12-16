import { asset, assetInfo } from '../asset'

interface PictureProps {
  /** Name in assets.json, such as "app/login". */
  name: string
  alt: string
  /** How wide the image is on screen, as in the sizes attribute. */
  sizes: string
  className?: string
  eager?: boolean
}

/** AVIF, then WebP, at two widths, with the size set so nothing jumps. */
export function Picture({ name, alt, sizes, className, eager }: PictureProps) {
  const { w, h, widths = [w] } = assetInfo(name)
  const set = (ext: string) => widths.map((x) => `${asset(`${name}-${x}.${ext}`)} ${x}w`).join(', ')
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img
        src={asset(`${name}-${widths[0]}.webp`)}
        srcSet={set('webp')}
        sizes={sizes}
        width={w}
        height={h}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
      />
    </picture>
  )
}

/** A phone showing a real app screen. Set --phone-w on a parent to resize it. */
export function Phone({ name, alt, eager }: { name: string; alt: string; eager?: boolean }) {
  return (
    <div className="phone">
      <div className="phone-screen">
        <Picture name={name} alt={alt} sizes="340px" eager={eager} />
      </div>
    </div>
  )
}
