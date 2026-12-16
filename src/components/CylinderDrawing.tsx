import type { CSSProperties } from 'react'

/** Draws its children between progress a and b of the scene around it. */
const at = (a: number, b: number) => ({ '--a': a, '--b': b }) as CSSProperties

const shell =
  'M162 150H478A92 92 0 0 1 570 242A92 92 0 0 1 478 334H162A92 92 0 0 1 70 242A92 92 0 0 1 162 150Z'
const inner = 'M322 168H478A74 74 0 0 1 552 242A74 74 0 0 1 478 316H322'
/** Edge of the cut between the outside view and the inside view. */
const cut = 'M322 150C334 172 308 190 322 212C336 234 308 252 322 274C336 296 310 312 322 334'

const gas = [
  [362, 206],
  [398, 190],
  [436, 208],
  [476, 194],
  [512, 218],
  [380, 244],
  [420, 238],
  [458, 250],
  [498, 254],
  [528, 244],
  [356, 284],
  [396, 278],
  [438, 290],
  [478, 284],
  [510, 286],
] as const

/** Close-up of the inside surface of the wall: mostly smooth, with a few small pits. */
const surface =
  'M350 392H376L380 397L386 399L391 396L395 392H424L430 396L435 403L441 405L447 402L452 396L458 392H474L478 396L483 396L487 392H512'
const hatch = Array.from({ length: 12 }, (_, i) => `M${352 + i * 18} 412l-60 88`).join('')

/** Cutaway of a CNG cylinder. Line lengths follow --p on the stage. */
export function CylinderDrawing({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 640 520" className="cylinder" role="img" aria-label={label}>
      <defs>
        <clipPath id="lens">
          <circle cx="430" cy="420" r="70" />
        </clipPath>
      </defs>

      {/* Outside, cut line, inside wall */}
      <g style={at(0.02, 0.24)}>
        <path className="fill" d={shell} fill="var(--card)" />
        <path className="fill" d={`${cut}H478A92 92 0 0 0 478 150Z`} fill="var(--wall)" />
        <path
          className="fill"
          d="M322 168C334 182 310 194 322 212C336 234 308 252 322 274C334 292 314 302 322 316H478A74 74 0 0 0 478 168Z"
          fill="var(--gas)"
        />
        <path className="draw" pathLength={1} d={shell} />
        <path className="draw thin" pathLength={1} d={inner} />
        <path className="draw thin" pathLength={1} d={cut} />
        {/* Mounting straps */}
        <path className="draw thin" pathLength={1} d="M128 157V327M146 151V333" />
        <path className="draw thin" pathLength={1} d="M276 150V334M294 150V334" />
        {/* Neck and valve */}
        <path className="draw" pathLength={1} d="M568 226H590V258H568" />
        <path className="draw" pathLength={1} d="M590 218H616V266H590Z" />
        <path className="draw" pathLength={1} d="M603 218V200M592 200H614" />
      </g>

      {/* Beat 1: gas and the gauge */}
      <g style={at(0.14, 0.34)}>
        {gas.map(([cx, cy], i) => (
          <circle
            key={i}
            className="pop"
            cx={cx}
            cy={cy}
            r={i % 3 === 0 ? 5 : 3.5}
            fill="var(--brand-leaf)"
          />
        ))}
        <path className="draw thin" pathLength={1} d="M603 200V126H540" />
        <circle className="fill" cx="482" cy="80" r="58" fill="var(--card)" />
        <circle className="draw" pathLength={1} cx="482" cy="80" r="58" />
        <path className="draw tick" pathLength={1} d="M445 112A49 49 0 1 1 519 112" />
        <g className="needle">
          <path d="M482 80V42" stroke="var(--brand-green)" strokeWidth="4" strokeLinecap="round" />
        </g>
        <circle className="pop" cx="482" cy="80" r="5" fill="var(--ink)" />
        <text className="fade" x="482" y="122" textAnchor="middle">
          200 bar
        </text>
      </g>

      {/* Beat 2: a closer look at the wall */}
      <g style={at(0.38, 0.6)}>
        <circle className="draw thin" pathLength={1} cx="430" cy="325" r="13" />
        <path className="draw thin" pathLength={1} d="M430 338V350" />
        <g clipPath="url(#lens)" className="fade">
          <rect x="350" y="345" width="160" height="150" fill="var(--gas)" />
          <path d={`${surface}V500H350Z`} fill="var(--wall)" />
          <path d={hatch} stroke="var(--ink)" strokeOpacity="0.28" strokeWidth="1.5" />
          <path
            d={surface}
            stroke="var(--ink)"
            strokeWidth="2.4"
            fill="none"
            strokeLinejoin="round"
          />
          <path
            d="m441 405 5 15-7 12 5 16"
            stroke="var(--ink)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="384" cy="368" r="4" fill="var(--brand-leaf)" />
          <circle cx="420" cy="362" r="5" fill="var(--brand-leaf)" />
          <circle cx="462" cy="370" r="4" fill="var(--brand-leaf)" />
        </g>
        <circle className="draw" pathLength={1} cx="430" cy="420" r="70" />
      </g>

      {/* Beat 3: the plate and the 3-year cycle */}
      <g style={at(0.66, 0.88)}>
        <rect className="fill" x="160" y="198" width="104" height="88" rx="8" fill="var(--card)" />
        <rect className="draw" pathLength={1} x="160" y="198" width="104" height="88" rx="8" />
        <text className="fade small" x="172" y="220">
          TESTED
        </text>
        <text className="fade" x="172" y="237">
          02/2025
        </text>
        <text className="fade small" x="172" y="260">
          NEXT DUE
        </text>
        <text className="fade due" x="172" y="277">
          02/2028
        </text>

        <path className="draw leaf" pathLength={1} d="M84 440H292" />
        {[0, 1, 2, 3].map((year) => (
          <circle
            key={year}
            className="pop"
            cx={84 + (year * 208) / 3}
            cy="440"
            r={year === 0 || year === 3 ? 10 : 6}
            fill={year === 0 || year === 3 ? 'var(--brand-green)' : 'var(--brand-leaf)'}
          />
        ))}
        <path
          className="fade"
          d="m79.500 440 3.200 3.200 6-6.400M287.500 440l3.200 3.200 6-6.400"
          stroke="#fff"
          strokeWidth="2.200"
          fill="none"
        />
        <text className="fade" x="84" y="474" textAnchor="middle">
          Test
        </text>
        <text className="fade" x="188" y="474" textAnchor="middle">
          3 years
        </text>
        <text className="fade" x="292" y="474" textAnchor="middle">
          Test
        </text>
        <path className="draw thin" pathLength={1} d="M188 286V424" strokeDasharray="1" />
      </g>
    </svg>
  )
}
