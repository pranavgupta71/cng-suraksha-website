const paths = {
  ok: 'M9 1.2a7.8 7.8 0 1 0 0 15.6A7.8 7.8 0 0 0 9 1.2Zm3.9 5.9-4.6 4.9a.9.9 0 0 1-1.3 0L5 9.9a.9.9 0 1 1 1.3-1.3l1.4 1.5 3.9-4.2a.9.9 0 1 1 1.3 1.2Z',
  stop: 'M9 1.2a7.8 7.8 0 1 0 0 15.6A7.8 7.8 0 0 0 9 1.2Zm3.1 9.7a.9.9 0 1 1-1.2 1.2L9 10.3l-1.9 1.8a.9.9 0 1 1-1.2-1.2L7.7 9 5.900 7.100a.9.9 0 1 1 1.2-1.2L9 7.700l1.900-1.800a.9.9 0 1 1 1.200 1.200L10.300 9l1.800 1.900Z',
  wait: 'M9 1.2a7.8 7.8 0 1 0 0 15.6A7.8 7.8 0 0 0 9 1.2Zm.9 7.400 2.500 1.600a.9.9 0 1 1-1 1.500L8.500 9.800A.9.9 0 0 1 8.100 9V5.300a.9.9 0 0 1 1.800 0v3.300Z',
}

/** Solid status icons, 18 × 18. */
export function StatusIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" clipRule="evenodd" d={paths[name]} />
    </svg>
  )
}

const lines = {
  search: (
    <>
      <rect x="3" y="11" width="26" height="12" rx="6" />
      <path d="M11 11l2 4-2 3 2 5" />
      <circle cx="21" cy="17" r="3.200" />
      <path d="M23.500 19.500 27 27" />
    </>
  ),
  people: (
    <>
      <circle cx="11" cy="10" r="4" />
      <path d="M3.500 26c0-5 3-8 7.500-8s7.500 3 7.500 8" />
      <circle cx="22.500" cy="13" r="3" />
      <path d="M21.500 19.200c4.200-.6 7 2.300 7 6.800" />
    </>
  ),
  document: (
    <>
      <path d="M7 4h12l6 6v18H7z" />
      <path d="M19 4v6h6" />
      <path d="m11.500 19 3 3 6-6.500" />
    </>
  ),
  pin: (
    <>
      <path d="M16 28.500s9.500-8 9.500-15.500a9.500 9.500 0 0 0-19 0c0 7.500 9.500 15.500 9.500 15.500Z" />
      <circle cx="16" cy="13" r="3.500" />
    </>
  ),
  queue: (
    <>
      <rect x="4" y="5" width="24" height="6" rx="2" />
      <rect x="4" y="14" width="24" height="6" rx="2" />
      <path d="M4 26h13" />
      <path d="m21 25.500 2.500 2.500 4.500-5" />
    </>
  ),
  display: (
    <>
      <rect x="3" y="6" width="26" height="16" rx="2.500" />
      <path d="M11 28h10M16 22v6" />
      <path d="m11.500 14 3 3 6-6" />
    </>
  ),
  record: (
    <>
      <circle cx="16" cy="16" r="12" />
      <path d="M16 9v7l5 3" />
    </>
  ),
  sticker: (
    <>
      <path d="M5 8a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v11l-8 8H8a3 3 0 0 1-3-3z" />
      <path d="M19 27v-5a3 3 0 0 1 3-3h5" />
      <path d="m10.500 13.500 3 3 6-6" />
    </>
  ),
}

export type LineIconName = keyof typeof lines

/** Outline icons, 32 × 32. */
export function LineIcon({ name, size = 36 }: { name: LineIconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {lines[name]}
    </svg>
  )
}

export function Chevron() {
  return (
    <svg className="chev" width="7" height="11" viewBox="0 0 7 11" fill="none" aria-hidden>
      <path
        d="m1 1 4.500 4.500L1 10"
        stroke="currentColor"
        strokeWidth="1.700"
        strokeLinecap="round"
      />
    </svg>
  )
}
