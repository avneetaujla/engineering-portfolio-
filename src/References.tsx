import type { Figure } from './projects'

const sources: Record<string, [string, string]> = {
  insight: [
    'Cognex reference manual, pp. 7–11',
    'https://docs.cognex.com/is-usp_2520/EN/IS8900_Reference_Manual.pdf#page=7',
  ],
  'smc-vex': [
    'Photo by SMC',
    'https://www.smcin.com/images/6_1_2-VEX3-P1726-1.jpg',
  ],
  pilot: [
    'SMC VEX3 catalogue, p. 10',
    'https://ca01.smcworld.com/catalog/New-products-en/mpv/es11-112-vex3/data/es11-112-vex3.pdf#page=11',
  ],
  banner: [
    'Banner Engineering, p. 3',
    'https://info.bannerengineering.com/cs/groups/public/documents/literature/212568.pdf#page=3',
  ],
  'raspberry-pi': [
    'Raspberry Pi product brief',
    'https://pip-assets.raspberrypi.com/categories/545-raspberry-pi-4-model-b/documents/RP-008344-DS-7-raspberry-pi-4-product-brief.pdf#page=6',
  ],
  coil: [
    'Light Metal Age, Novelis Kingston',
    'https://www.lightmetalage.com/news/industry-news/flat-rolled-sheet/novelis-kingston-celebrates-75th-anniversary/',
  ],
}

export function Caption({ data: [id, label] }: { data: Figure }) {
  const credit = sources[id]
  return (
    <figcaption>
      {label}
      {credit && (
        <>
          {' '}
          <a
            className="credit"
            href={credit[1]}
            target="_blank"
            rel="noopener noreferrer"
          >
            {credit[0]} ↗
          </a>
        </>
      )}
    </figcaption>
  )
}

// Every view uses the same original marked panel from the project PDF.
// Cropping within the source coordinates keeps the two details registered.
export function Inspection({ alt }: { alt: string }) {
  return (
    <svg
      viewBox="0 0 818 520"
      className="inspection"
      role="img"
      aria-label={alt}
    >
      <image href="/media/panel.webp" width="390" height="520" />
      <svg
        x="394"
        y="0"
        width="424"
        height="258"
        viewBox="39 44 200 122"
        preserveAspectRatio="xMidYMid slice"
      >
        <image href="/media/panel.webp" width="390" height="520" />
      </svg>
      <svg
        x="394"
        y="262"
        width="424"
        height="258"
        viewBox="110 310 255 155"
        preserveAspectRatio="xMidYMid slice"
      >
        <image href="/media/panel.webp" width="390" height="520" />
      </svg>
    </svg>
  )
}

export function PilotLabel() {
  return (
    <svg className="pilot-label" viewBox="0 0 574 373" aria-hidden="true">
      <path d="M431 99L532 200V258H392" stroke="#4c555b" fill="none" />
      <circle
        cx="431"
        cy="99"
        r="4"
        fill="#f1531e"
        stroke="white"
        strokeWidth="1.25"
      />
      <text
        x="392"
        y="248"
        fontSize="15"
        fontFamily="DM,monospace"
        fill="#323940"
      >
        PILOT ASSEMBLY
      </text>
    </svg>
  )
}
