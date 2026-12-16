import manifest from './content/assets.json'

/** URL of a file in public/assets. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`

interface Entry {
  w: number
  h: number
  widths?: number[]
  count?: number
}

/** Size and available widths of an image, written by scripts/extract-assets.py. */
export function assetInfo(name: string): Entry {
  const entry = (manifest as Record<string, Entry>)[name]
  if (!entry) throw new Error(`No asset called "${name}" in assets.json`)
  return entry
}
