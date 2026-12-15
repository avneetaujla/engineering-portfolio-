import { useState } from 'react'
import { Box, Layers, Pause, Play } from 'lucide-react'

// The housing, lens and bracket come from the Cognex 8900 manual, pp. 8–11.
// The plate is projected onto the underside plane of the isometric housing.
// External accessories are examples. The optical stack inside the case is unknown.
export function Camera() {
  const [open, change] = useState(true)
  return (
    <figure className={'assembly ' + (open ? 'open' : 'closed')}>
      <div className="drawing">
        <span className="shade" />
        <svg
          className="parts"
          viewBox="0 0 800 462"
          role="img"
          aria-label={
            (open ? 'Exploded' : 'Assembled') +
            ' reference view of a Cognex In-Sight IS8912 with an example Moritex SR lens and BKT-IS8K-01 mounting bracket.'
          }
        >
          <defs>
            <clipPath id="lens-edge">
              <path d="M40 235 Q39 200 58 191 L91 177 Q98 175 103 177 L161 146 Q172 140 184 139 L249 112 Q265 103 283 102 L312 91 L333 82 370 67 Q381 64 398 73 L426 63 Q440 58 460 80 L469 92 Q481 94 495 105 C536 139 562 222 537 265 Q541 305 525 326 L470 347 479 377 453 386 447 371 449 364 443 360 407 374 416 404 390 416 383 400 386 391 380 387 312 417 302 426 181 486 C132 508 39 342 40 235Z" />
            </clipPath>
          </defs>
          <g
            className="axis"
            stroke="#8d989f"
            strokeWidth="1.2"
            strokeDasharray="7 5"
          >
            <path d="M224 293L441 197 M392 253V365 M502 297V394 M660 211V321" />
          </g>
          <g className="bracket">
            <g transform="matrix(.96 .24 .701 -.316 383 267)">
              <rect
                y="0"
                width="131"
                height="239"
                transform="translate(10 -13)"
                fill="#202228"
                rx="2"
              />
              <path d="M0 0L10 -13H141L131 0Z" fill="#42454b" />
              <path d="M131 0L141 -13V226L131 239Z" fill="#26292c" />
              <image
                href="/media/bkt-is8k.webp"
                width="131"
                height="239"
                preserveAspectRatio="none"
              />
            </g>
          </g>
          <g className="camera-body">
            <image
              href="/media/is8900-body.webp"
              x="364"
              y="12"
              width="342"
              height="290"
            />
          </g>
          <g className="optic">
            <g
              transform="translate(38 167) scale(.556 .526)"
              clipPath="url(#lens-edge)"
            >
              <image href="/media/moritex-sr.webp" width="619" height="548" />
            </g>
          </g>
        </svg>
        <div className="callouts" aria-hidden="true">
          <svg viewBox="0 0 800 462" fill="none">
            <path d="M163 268 V174 L127 138 H38 M430 199 L317 86 H201 M566 356 L617 407 H769" />
            <circle cx="163" cy="268" r="4" />
            <circle cx="430" cy="199" r="4" />
            <circle cx="566" cy="356" r="4" />
          </svg>
          <span>SR lens</span>
          <span>C-mount</span>
          <span>Bracket</span>
        </div>
      </div>
      <figcaption>
        <span>
          <a className="credit" href="/projects/split-detection-camera#optics">
            Cognex IS8912
          </a>{' '}
          <i>/</i> Reference
        </span>
        <button
          type="button"
          onClick={() => change(!open)}
          aria-label={open ? 'Assemble camera' : 'Explode camera'}
        >
          {open ? <Box /> : <Layers />}
          {open ? 'Assemble' : 'Explode'}
        </button>
      </figcaption>
    </figure>
  )
}

function RouteDrawing() {
  const [run, set] = useState(false)
  return (
    <figure className="diagram">
      <svg
        viewBox="0 0 700 290"
        role="img"
        aria-label="Side elevation showing the inclined transfer rising above existing equipment with a gravity discharge to the second line"
      >
        <defs>
          <pattern
            id="section"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <path d="M0 0V10" stroke="#bcc2c9" strokeWidth="1.8" />
          </pattern>
        </defs>
        <path d="M24 236 H676" stroke="#93999f" strokeDasharray="4 5" />
        <path
          d="M28 207H164L403 77H487L572 207H671"
          fill="none"
          stroke="#30393f"
          strokeWidth="13"
          strokeLinejoin="round"
        />
        <path
          d="M28 207H164L403 77H487L572 207H671"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <path
          d="M164 217L403 87H480"
          stroke="#627887"
          strokeWidth="3"
          fill="none"
        />
        <g className={run ? 'cleats moving' : 'cleats'}>
          {Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              className="cleat"
              style={{ animationDelay: (-i * 5) / 7 + 's' }}
              d="M0 0v-20"
              stroke="#30393f"
              strokeWidth="4"
            />
          ))}
        </g>
        <path d="M335 235v-92h152v92z" stroke="#919ca2" fill="url(#section)" />
        <rect x="342" y="177" width="138" height="22" fill="#f2f4f5" />
        <g fontSize="15" fill="#41484e" textAnchor="middle">
          <text x="412" y="193">
            Existing equipment
          </text>
          <text x="76" y="262">
            Line 3
          </text>
          <text x="619" y="262">
            Line 4
          </text>
          <text x="205" y="59">
            Retaining flaps
          </text>
          <text x="591" y="58">
            Gravity chute
          </text>
        </g>
        <path d="M202 72l31 65M575 71l-43 47" stroke="#808b92" fill="none" />
        <g className={'parcel ' + (run ? 'moving' : '')}>
          <rect x="-13" y="-8" width="26" height="16" rx="4" fill="#ed531e" />
        </g>
      </svg>
      <figcaption>
        Transfer path · Conceptual side view
        <button onClick={() => set(!run)}>
          {run ? <Pause /> : <Play />}
          {run ? 'Pause' : 'Run transfer'}
        </button>
      </figcaption>
    </figure>
  )
}

function Fit() {
  const [i, set] = useState(2)
  const gap = [-6, 15, 4][i]
  return (
    <figure className="diagram">
      <div className="switch">
        {['Tight', 'Loose', 'Sliding fit'].map((s, n) => (
          <button aria-pressed={i === n} key={s} onClick={() => set(n)}>
            {s}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 600 306"
        role="img"
        aria-label="Cross-section of the upright metal boss in the printed holder. Clearance is exaggerated."
      >
        <defs>
          <pattern id="cut" width="9" height="9" patternUnits="userSpaceOnUse"
            patternTransform="rotate(40)">
            <rect width="9" height="9" fill="#ddf3e5" />
            <path d="M0 0V9" stroke="#399261" strokeWidth="1.4" />
          </pattern>
        </defs>
        <path
          d={`M196 173H${262 - gap}V236H${338 + gap}V173H404V282H196Z`}
          stroke="#195e3a" strokeWidth="2" fill="url(#cut)"
        />
        <path d="M262 62H338V235H262Z" fill="#bfc5c7" stroke="#3e4549" strokeWidth="1.5" />
        <rect x="203" y="42" width="194" height="20" rx="3" fill="#42484d" />
        <path d="M224 43V61M249 43V61M351 43V61M376 43V61"
          stroke="#eee" strokeDasharray="5 3" />
        {gap < 0 && (
          <g fill="#e54e13">
            <rect x="262" y="173" width={-gap} height="63" />
            <rect x={338 + gap} y="173" width={-gap} height="63" />
          </g>
        )}
        <path stroke="#536168" strokeDasharray="12 3 2 3" d="M300 23V294" />
        <path d="M140 221H226M328 120H453M393 52H453" fill="none" stroke="#404e56" strokeWidth="1.5" />
        <g fill="#ed531e">
          <circle cx="226" cy="221" r="4" />
          <circle cx="328" cy="120" r="4" />
          <circle cx="393" cy="52" r="4" />
        </g>
        <g fontSize="19" fill="#151719">
          <text x="130" y="227" textAnchor="end">PLA holder</text>
          <text x="464" y="126">Metal boss</text>
          <text x="464" y="58">Top plate</text>
        </g>
      </svg>
      <figcaption aria-live="polite">
        {
          [
            'The first fit made the boss difficult to insert.',
            'Excess clearance allowed the boss to move sideways.',
            'The boss slid into position without binding or excess play.',
          ][i]
        }{' '}
        <small>Clearance exaggerated</small>
      </figcaption>
    </figure>
  )
}

function Trim() {
  return (
    <figure className="edges">
      <div>
        {['good', 'bad'].map((k, i) => (
          <div key={k}>
            <img
              src={'/media/' + k + '.webp'}
              alt={
                i
                  ? 'Rough transition with cavities'
                  : 'Even transition at the trimmed edge'
              }
            />
            <strong>{i ? 'Escalate' : 'Acceptable'}</strong>
            <p>
              {i
                ? 'Irregular transition with visible cavities.'
                : 'Relatively straight, consistent transition.'}
            </p>
          </div>
        ))}
      </div>
    </figure>
  )
}
function TestSet() {
  return (
    <figure className="testset">
      <div>
        {['Good panels', 'Split panels'].map((s, i) => (
          <section key={s}>
            <div>
              <b>{s}</b>
              <span>15 / 15</span>
            </div>
            <div className={'marks m' + i}>
              {Array.from({ length: 15 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
            <small>{i ? 'No missed splits' : 'No false positives'}</small>
          </section>
        ))}
      </div>
      <figcaption>
        Held-out validation set · Each mark represents one test panel.
      </figcaption>
    </figure>
  )
}
const processes: Record<string, [string, string][]> = {
  'smc-vex': [
    ['Air supply', 'Fibre was travelling downstream.'],
    ['Pilot spool', 'Debris disrupted switching.'],
    ['Robot transfer', 'Vacuum or release became unreliable.'],
  ],
  banner: [
    ['Sensor', 'Measure the operating condition.'],
    ['PLC', 'Associate the signal with an asset.'],
    ['EDC & Andon', 'Compare to a threshold and flag exceptions.'],
  ],
  'raspberry-pi': [
    ['Image capture', 'VIKS camera at the scrap path'],
    ['Classification', 'Raspberry Pi vision application'],
    ['Decision', 'Normal flow or build-up'],
  ],
  coil: [
    ['Part number', 'Identify the incoming material.'],
    ['PLC selection', 'Load the matching vision program.'],
    ['Inspection', 'Apply the existing pass or scrap logic.'],
  ],
}
export function DetailVisual({ name, index }: { name: string; index: number }) {
  if (name === 'conveyor' && index === 0) return <RouteDrawing />
  if (name === 'render-fixture' && index === 1) return <Fit />
  if (name === 'rav' && index === 0) return <Trim />
  if (name === 'panel' && index === 2) return <TestSet />
  if (processes[name] && index === 0)
    return (
      <ol className="process">
        {processes[name].map(([a, b]) => (
          <li key={a}>
            <b>{a}</b>
            <p>{b}</p>
          </li>
        ))}
      </ol>
    )
  return null
}
