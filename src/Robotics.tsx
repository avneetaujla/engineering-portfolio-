import { useEffect, useRef, useState } from 'react'
import type { Project } from './projects'

const scans = [
  ['A1', -7], ['A2', -7], ['A3', 11], ['A4', 134],
  ['B4', 0], ['B3', 3], ['B2', 3], ['B1', 0],
  ['C1', 7], ['C2', null],
] as const

function cell(index: number) {
  const key = scans[index][0]
  return [49 + (Number(key[1]) - 1) * 48, 46 + (key.charCodeAt(0) - 65) * 48]
}

function Scan() {
  const [step, setStep] = useState(scans.length - 1)
  const [name, reading] = scans[step]
  const [x, y] = cell(step)
  return (
    <figure>
      <div className="lab-drawing lab-scan">
        <svg viewBox="0 0 230 224" role="img" aria-label={'Grid search from A1 to ' + name}>
          <rect x="25" y="22" width="192" height="192" fill="white" stroke="#a7afb4" />
          <path d="M25 70H217 M25 118H217 M25 166H217 M73 22V214 M121 22V214 M169 22V214" stroke="#c2c7ca" />
          {['A', 'B', 'C', 'D'].map((row, i) => (
            <g key={row} textAnchor="middle" fill="#545b62">
              <text x={49 + i * 48} y="14">{i + 1}</text>
              <text x="10" y={51 + i * 48}>{row}</text>
            </g>
          ))}
          <rect x={x - 23} y={y - 23} width="46" height="46" fill="#ffe6da" />
          <polyline points={scans.slice(0, step + 1).map((_, i) => cell(i).join(',')).join(' ')}
            stroke="#24282a" strokeWidth="2" fill="none" />
          {scans.slice(0, step).map(([key], i) => (
            <circle key={key} cx={cell(i)[0]} cy={cell(i)[1]} r="4" fill="#24282a" />
          ))}
          <circle cx={x} cy={y} r="9" fill="var(--accent)" stroke="white" strokeWidth="2" />
        </svg>
        <div className="lab-readout">
          <div aria-live="polite">
            <span>Cell {name}</span>
            <strong>{reading === null ? 'Hippo found' : reading + ' mm'}</strong>
            <p>{reading === null ? 'Pick and release into the basket.' : 'Skip and move to ' + scans[step + 1][0] + '.'}</p>
          </div>
          <label>Scan step {step + 1} / {scans.length}
            <input type="range" min="1" max={scans.length} value={step + 1}
              onChange={e => setStep(Number(e.target.value) - 1)} />
          </label>
        </div>
      </div>
      <figcaption>Step through the recorded run. Baxter reached C2 on its tenth check and stopped the search.</figcaption>
    </figure>
  )
}

function Jar() {
  return (
    <figure>
      <div className="lab-drawing">
        <svg viewBox="0 0 420 210" role="img" aria-label="One arm grips the jar while the other lifts the lid with a suction cup.">
          <g stroke="#272e33" strokeWidth="1.7" fill="#fff" strokeLinejoin="round">
            <path d="M181 103V113Q181 116 172 122Q166 126 166 136V184Q166 192 174 192H246Q254 192 254 184V136Q254 126 248 122Q239 116 239 113V103Z" />
            <rect x="178" y="98" width="64" height="7" rx="2" />
            <path d="M178 110H242 M173 183H247 M174 135V174" stroke="#a6aeb5" />
            <path d="M178 94V73 M242 94V73" strokeDasharray="4 4" stroke="#a6aeb5" />
            <path d="M196 9V31H224V9 M204 31V42H216V31" />
            <path d="M204 41L188 53H232L216 41Z" fill="#343a40" />
            <rect x="172" y="54" width="76" height="15" rx="3" fill="#ffddd0" stroke="#d5420d" />
            <path d="M267 90V54 M261 61L267 54L273 61" stroke="#d5420d" fill="none" />
            <path d="M116 139H135L144 133H164V171H144L135 165H116Z M304 139H285L276 133H256V171H276L285 165H304Z" fill="#d9dfe1" />
            <path d="M158 133V171 M262 133V171" strokeWidth="6" />
            <path d="M91 48H137L158 62H171 M289 42H264L250 48H226 M307 151H319" fill="none" stroke="#858d94" strokeWidth="1.2" />
          </g>
          <g fill="currentColor">
            <text x="55" y="52">Lid</text>
            <text x="294" y="36">Suction</text><text x="294" y="53">cup</text>
            <text x="327" y="155">Gripper</text>
          </g>
        </svg>
      </div>
      <figcaption>Gripper and suction cup alignment. The sketch separates the lid from the jar to show the lift.</figcaption>
    </figure>
  )
}

// Coordinates transcribed from the notebook in the recording. Y increases upward.
const letters: Record<string, number[][]> = {
  S: [[50,100],[0,100],[0,50],[50,50],[50,0],[0,0]],
  L: [[0,100],[0,0],[50,0]],
  O: [[0,100],[50,100],[50,0],[0,0],[0,100]],
  W: [[0,100],[10,0],[25,60],[40,0],[50,100]],
  U: [[0,100],[0,0],[50,0],[50,100]],
  B: [[0,0],[0,100],[50,75],[0,50],[50,25],[0,0]],
}

function Plot() {
  const [word, setWord] = useState('BUS')
  const chars = word.split('')
  return (
    <figure>
      <div className="lab-drawing lab-plot">
        <svg viewBox="-21 -12 252 124" role="img" aria-label={'Pen path for ' + word}>
          <g stroke="#cbd1d5" strokeWidth=".7" strokeDasharray="2 2">
            <path d="M-12 0H222 M-12 50H222 M-12 100H222" />
          </g>
          {chars.map((letter, i) => (
            <g key={i + letter} transform={'translate(' + i * 80 + ' 100) scale(1 -1)'}>
              <polyline points={letters[letter].map(p => p.join(',')).join(' ')}
                stroke="currentColor" fill="none" strokeWidth="2" strokeLinejoin="round" pathLength="1" />
              {letters[letter].map(([x, y], j) => (
                <circle key={j} cx={x} cy={y} r="2.45" fill="var(--accent)" />
              ))}
            </g>
          ))}
        </svg>
        <div className="lab-letters">
          {chars.map((letter, i) => (
            <select key={i} aria-label={'Letter ' + (i + 1)} value={letter}
              onChange={e => setWord(word.slice(0, i) + e.target.value + word.slice(i + 1))}>
              {Object.keys(letters).sort().map(ch => <option key={ch}>{ch}</option>)}
            </select>
          ))}
        </div>
      </div>
      <figcaption>Change any letter to preview the path. I reconstructed the six letter shapes from coordinates visible in the recording.</figcaption>
    </figure>
  )
}

function Maze() {
  const [angle, setAngle] = useState(8)
  const direction = angle > 0 ? 'right' : angle < 0 ? 'left' : 'level'
  return (
    <figure>
      <div className="lab-drawing lab-maze">
        <svg viewBox="0 0 400 176" role="img" aria-label={'Board slope, ' + direction}>
          <path d="M18 101H382" stroke="#a1a8ae" strokeDasharray="4 4" />
          <g transform={'rotate(' + angle + ' 200 101)'}>
            <rect x="38" y="101" width="324" height="10" rx="1" fill="#fff" stroke="currentColor" strokeWidth="2" />
            <path d="M39 101V86 M361 101V86" stroke="currentColor" strokeWidth="3" />
            <circle cx="200" cy="84" r="16" fill="#f1531e" stroke="#c3390a" strokeWidth="1.5" />
            {angle !== 0 && (
              <g transform={'translate(200 84) scale(' + Math.sign(angle) + ' 1)'}>
                <path d={'M25 0H' + (48 + Math.abs(angle) * 4) + 'l-8 -6m8 6l-8 6'}
                  stroke="#c83906" strokeWidth="2.25" fill="none" />
              </g>
            )}
          </g>
          <path d="M200 18V58l-6 -8m6 8l6 -8" stroke="currentColor" strokeWidth="2" fill="none" />
          <text x="214" y="32">Gravity</text>
          <text x="200" y="162" textAnchor="middle">{angle ? 'Downhill to the ' + direction : 'Level board'}</text>
        </svg>
        <label>Board tilt
          <input type="range" min="-15" max="15" value={angle} onChange={e => setAngle(Number(e.target.value))} />
          <output>{angle}°</output>
        </label>
      </div>
      <figcaption>Adjust the tilt to see which way gravity pulls the ball along the board. The angles are illustrative.</figcaption>
    </figure>
  )
}

const demos = [
  {
    id: 'grid', robot: 'Baxter', task: 'Grid search', file: 'baxter-scan', speed: 3,
    topic: 'Distance sensing', title: 'Finding a hippo in 16 cells',
    body: 'I taught Baxter the 16 positions on a taped grid and programmed it to scan one row at a time, reversing direction at each turn. At each stop, my program used a distance reading to decide whether to pick up the toy hippo or keep searching.',
    Drawing: Scan,
  },
  {
    id: 'jar', robot: 'Baxter', task: 'Jar opening', file: 'baxter-lid', speed: 3,
    topic: 'Two-arm coordination', title: 'Opening a jar with both arms',
    body: 'I programmed one arm to bring the jar under the suction cup on the other arm. The gripper had to hold the jar steady while the cup made contact, then wait for the lid to clear before moving the jar away.',
    Drawing: Jar,
  },
  {
    id: 'fanuc', robot: 'FANUC', task: 'Pen plotting', file: 'fanuc-pen', speed: 3,
    topic: 'Python & tool paths', title: 'Turning three letters into motion',
    body: 'I wrote a Python program that converts three letters into points relative to the pen’s starting position. For this run, I entered “BUS”. The arm lifted the pen between letters so it could move to the next starting point without drawing a line.',
    Drawing: Plot,
  },
  {
    id: 'kuka', robot: 'KUKA', task: 'Tilt maze', file: 'kuka-maze', speed: 2,
    topic: 'Orientation control', title: 'Steering a ball by tilting the maze',
    body: 'I programmed the KUKA arm to steer a red ball by tilting the maze. The tricky part was timing each change in slope. The ball kept rolling even as the board started to tilt in a new direction.',
    Drawing: Maze,
  },
]

function Player({ demo, active }: { demo: typeof demos[number]; active: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const [realtime, setRealtime] = useState(false)
  useEffect(() => {
    const player = video.current!
    player.defaultPlaybackRate = player.playbackRate = realtime ? 1 / demo.speed : 1
  }, [realtime, demo.speed])
  useEffect(() => {
    const player = video.current!
    if (!active) return
    player.muted = true
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let resume = !reduced
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (resume) void player.play().catch(() => {})
      } else if (!player.paused) {
        resume = true
        player.pause()
      } else if (player.currentTime > 0) {
        resume = false
      }
    })
    observer.observe(player)
    return () => {
      observer.disconnect()
      player.pause()
    }
  }, [active])
  const file = '/media/' + demo.file
  return (
    <figure className="lab-player">
      <video ref={video} muted playsInline loop controls controlsList="noplaybackrate"
        preload="none" poster={file + '-still.webp'} src={file + '.mp4'}
        aria-label={demo.robot + ' ' + demo.task} aria-describedby={demo.id + '-desc'} />
      <figcaption>
        <span>Lab footage · {realtime ? '1×' : demo.speed + '×'} speed</span>
        <button type="button" onClick={() => setRealtime(!realtime)}>
          {realtime ? 'Play at ' + demo.speed + '×' : 'Play at real speed'}
        </button>
      </figcaption>
    </figure>
  )
}

export function Robotics({ project }: { project: Project }) {
  const [selected, select] = useState(0)
  useEffect(() => {
    const sync = () => select(Math.max(0, demos.findIndex(d => '#' + d.id === location.hash)))
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  function show(index: number) {
    select(index)
    history.replaceState(history.state, '', '#' + demos[index].id)
  }
  return (
    <div className="lab">
      <h1>{project.title}<span>.</span></h1>
      <p>{project.summary}</p>
      <div role="tablist" aria-label="Lab demos" className="lab-tabs">
        {demos.map((demo, i) => (
          <button key={demo.id} type="button" role="tab" aria-selected={i === selected}
            aria-controls={'panel-' + demo.id} id={'tab-' + demo.id}
            tabIndex={i === selected ? 0 : -1} onClick={() => show(i)}
            onKeyDown={e => {
              const n = demos.length
              const next = {ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1}[e.key]
              if (next === undefined) return
              e.preventDefault()
              show(next)
              document.getElementById('tab-' + demos[next].id)?.focus()
            }}>
            <img width="56" height="56" alt="" src={'/media/' + demo.file + '-still.webp'} />
            <span><small>{demo.robot}</small>{demo.task}</span>
          </button>
        ))}
      </div>
      {demos.map(({ id, topic, title, body, Drawing }, i) => (
        <div key={id} role="tabpanel" className="lab-panel" hidden={i !== selected}
          id={'panel-' + id} aria-labelledby={'tab-' + id}>
          <Player demo={demos[i]} active={selected === i} />
          <div className="lab-story">
            <div className="kicker">{topic}</div>
            <h2>{title}</h2>
            <p id={id + '-desc'}>{body}</p>
            <Drawing />
          </div>
        </div>
      ))}
    </div>
  )
}
