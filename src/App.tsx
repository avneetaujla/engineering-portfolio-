import { useEffect, useRef, useState } from 'react'
import {
  Check,
  Copy,
  Download,
  FileText,
  LayoutGrid,
  Mail,
  Menu,
  Play,
  X,
  ZoomIn,
} from 'lucide-react'
import { projects, org, type Project, type Figure } from './projects'
import { skillCategories } from './skills'
import { Caption, Inspection, PilotLabel } from './References'
import { Robotics } from './Robotics'
import { Camera, DetailVisual } from './Engineering'

const email = 'aaujla02@uoguelph.ca'
const linkedin = 'https://www.linkedin.com/in/avneetaujla/'
const pdf = '/Avneet_Aujla_Engineering_Portfolio.pdf'
const description =
  'Mechanical design, industrial automation and machine vision projects by Avneet Aujla at Toyota, Cargill and the University of Guelph.'
const pathOf = (p: Project) => '/projects/' + p.slug
const src = (key: string) => '/media/' + key + '.webp'
const links = [
  ['/', 'Home'],
  ['/projects', 'Projects'],
  ['/experience', 'Experience'],
  ['/about', 'About'],
]
export const pages = [
  ...[
    ...links,
    ['/skills', 'Technical skills'],
    ['/resume', 'Résumé'],
    ['/work', 'Projects'],
    ['/portfolio-pdf', 'Project summary'],
    ['/404', 'Page not found'],
  ].map(([path, title]) => [
    path,
    title === 'Home' ? 'Mechanical Engineering Portfolio' : title,
    description,
    'insight',
  ]),
  ...projects.map((p) => [pathOf(p), p.title, p.summary, p.cover[0]]),
]

function Header({ path }: { path: string }) {
  const [show, toggle] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const active =
    path.startsWith('/projects/') || path === '/work'
      ? '/projects'
      : path === '/skills'
        ? '/about'
        : path
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          toggle(false)
          trigger.current?.focus()
        }
      }}
    >
      <div className="wrap nav">
        <a href="/" className="logo">
          <img src="/mark.svg" alt="" width="49" height="34" />
          Avneet Aujla
        </a>
        <nav aria-label="Main" id="nav" className={show ? 'show' : ''}>
          {links.map(([url, label]) => (
            <a
              key={url}
              aria-current={active === url ? 'page' : undefined}
              href={url}
            >
              {label}
            </a>
          ))}
          <a className="small-only" href="/resume">
            Résumé
          </a>
        </nav>
        <div className="end">
          <a className="contact" href="#contact" onClick={() => toggle(false)}>
            <Mail size={17} />
            Contact
          </a>
          <button
            ref={trigger}
            aria-controls="nav"
            className="small-only"
            aria-expanded={show}
            aria-label={show ? 'Close navigation' : 'Open navigation'}
            onClick={() => toggle(!show)}
          >
            {show ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  const [copied, set] = useState(false)
  const [fail, problem] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      set(true)
      setTimeout(() => set(false), 2200)
    } catch {
      problem(true)
    }
  }
  return (
    <footer id="contact" tabIndex={-1}>
      <div className="wrap">
        <div className="footmain">
          <div>
            <div className="kicker">Get in touch</div>
            <div className="email">
              <a href={'mailto:' + email}>{email}</a>
              <button
                onClick={copy}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copied ? <Check /> : <Copy />}
              </button>
            </div>
            <span role="status">
              {copied
                ? 'Email copied'
                : fail
                  ? 'Select the email address to copy it manually.'
                  : ''}
            </span>
          </div>
          <div className="footlinks">
            <a href={linkedin}>LinkedIn</a>
            <a href="/resume">Résumé</a>
            <a href={pdf}>Portfolio PDF</a>
          </div>
        </div>
        <div className="base">
          <span>© 2026 Avneet Aujla</span>
          <span>Guelph, Ontario</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}

function Hero() {
  return (
    <div className="intro">
      <div className="wrap hero">
        <div className="identity">
          <div className="kicker">Mechanical Engineering</div>
          <h1>
            Avneet Aujla<span>.</span>
          </h1>
          <p>
            I’m a mechanical engineering student at the University of Guelph. I
            built machine vision systems at <b>Toyota</b> and designed
            production equipment at <b>Cargill</b>.
          </p>
          <div className="actions">
            <a className="btn solid" href="#work">
              View projects
            </a>
            <a className="btn" href="/resume">
              <FileText />
              Résumé
            </a>
          </div>
        </div>
        <Camera />
      </div>
    </div>
  )
}
function Tile({ p, i }: { p: Project; i: number }) {
  return (
    <a className="tile" href={pathOf(p)}>
      <div className={'cover ' + p.cover[0]}>
        {p.cover[0] === 'panel' ? (
          <Inspection alt={p.cover[1]} />
        ) : (
          <img
            alt={p.cover[1]}
            src={src(p.cover[0])}
            loading={i < 2 ? 'eager' : 'lazy'}
            width="900"
            height="586"
          />
        )}
        {p.kind && <span className="source-tag">{p.kind}</span>}
        {(p.video || p.slug === 'robotic-systems') && (
          <span className="clip">
            <Play size={15} fill="currentColor" />
            {p.slug === 'robotic-systems' ? '4 demos' : 'Demo'}
          </span>
        )}
      </div>
      <div className="byline">
        {p.client === 'Guelph' ? 'University of Guelph' : p.client}
        <i />
        {p.discipline}
      </div>
      <h3>{p.title}</h3>
      <div className="result">
        <b>{p.stat[0]}</b> {p.stat[1]}
      </div>
    </a>
  )
}

function Listing({ home = false }: { home?: boolean }) {
  const [filter, set] = useState('All')
  const options = ['All', 'Toyota', 'Cargill', 'Guelph']
  useEffect(() => {
    if (home) return
    const selection = new URLSearchParams(location.search).get('company')
    if (selection && options.includes(selection)) set(selection)
  }, [home])
  function choose(v: string) {
    set(v)
    const url = new URL(location.href)
    if (v === 'All') url.searchParams.delete('company')
    else url.searchParams.set('company', v)
    history.replaceState(null, '', url)
  }
  const list = home
    ? projects.slice(0, 4)
    : projects.filter((p) => filter === 'All' || p.client === filter)
  return (
    <section
      id="work"
      className={'wrap work ' + (home ? 'selected' : 'catalogue')}
    >
      {home ? (
        <div className="sectionHead">
          <h2>Selected projects</h2>
          <a className="plain" href="/projects">
            <LayoutGrid />
            All projects <span>({projects.length})</span>
          </a>
        </div>
      ) : (
        <>
          <div className="head">
            <div className="kicker">Portfolio</div>
            <h1>
              Projects<span>.</span>
            </h1>
          </div>
          <div
            className="filters"
            role="group"
            aria-label="Filter projects by organization"
          >
            {options.map((v) => (
              <button
                key={v}
                onClick={() => choose(v)}
                aria-pressed={filter === v}
              >
                {v === 'Guelph' ? 'University of Guelph' : v}
              </button>
            ))}
            <span aria-live="polite">{list.length} projects</span>
          </div>
        </>
      )}
      <div className="grid">
        {list.map((p, i) => (
          <Tile p={p} i={i} key={p.slug} />
        ))}
      </div>
      {home && (
        <a className="btn more" href="/projects">
          View all {projects.length} projects
        </a>
      )}
      <p className="note">
        Product references come from the sources linked in each project. Factory
        drawings and PLC programs are omitted.
      </p>
    </section>
  )
}

const jobs = [
  {
    name: 'Toyota',
    id: 'tmmc',
    title: 'Press Engineering Analyst Co-op',
    time: 'Jan – Aug 2026',
    place: 'Woodstock, ON',
    body: 'I worked alongside maintenance, quality and production teams in the press shop. My projects included inspecting panels between press strokes, investigating robot downtime and building offline tooling for two plants.',
  },
  {
    name: 'Cargill',
    id: 'cargill',
    title: 'Plant Project Engineering Intern',
    time: 'Apr – Aug 2025',
    place: 'Guelph, ON',
    body: 'I worked on capital projects from plant walkdowns to installation. I designed a conveyor transfer and a sliding gate extension, reviewed contractor bids and presented my work to the North American leadership team in Wichita.',
  },
] as const
function Experience({ home = false }: { home?: boolean }) {
  return (
    <section className={'experience ' + (home ? 'summary' : '')}>
      <div className="wrap">
        {home ? (
          <div className="sectionHead">
            <h2>Experience</h2>
            <a className="plain" href="/resume">
              <FileText />
              Résumé
            </a>
          </div>
        ) : (
          <div className="head">
            <div className="kicker">12 months in manufacturing</div>
            <h1>
              Experience<span>.</span>
            </h1>
          </div>
        )}
        {jobs.map((j) => (
          <article key={j.id} id={j.id}>
            <div className="employer">
              <img src={'/' + j.id + '-logo.webp'} alt="" />
              <div>
                <h3>{org[j.name]}</h3>
                <p>{j.place}</p>
              </div>
            </div>
            <div className="duties">
              <h4>{j.title}</h4>
              <p>{j.body}</p>
              {home ? (
                <a className="txt" href={'/projects?company=' + j.name}>
                  {j.name} projects
                </a>
              ) : (
                <div className="joblinks">
                  {projects
                    .filter((p) => p.client === j.name)
                    .map((p) => (
                      <a href={pathOf(p)} key={p.slug}>
                        <img src={src(p.cover[0])} loading="lazy" alt="" />
                        {p.title}
                      </a>
                    ))}
                </div>
              )}
            </div>
            <span className="period">{j.time}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
function Skills({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className="wrap skills" id="skills">
      {standalone ? (
        <h1>
          Technical skills<span>.</span>
        </h1>
      ) : (
        <h2>Technical skills</h2>
      )}
      {skillCategories.map((s) => (
        <div key={s.id}>
          <h3>{s.title}</h3>
          <p>{s.skills.join(' · ')}</p>
          <a href={'/projects/' + s.project[0]}>{s.project[1]}</a>
        </div>
      ))}
    </section>
  )
}
function About() {
  return (
    <>
      <section className="wrap about">
        <div>
          <div className="kicker">About me</div>
          <h1>
            Avneet Aujla<span>.</span>
          </h1>
          <p>
            I study mechanical engineering at the University of Guelph. I like
            working on machines I can stand next to, test and take apart.
          </p>
          <p>
            At Toyota, I spent eight months in the press shop. One of the most
            useful things I learned there came from a camera that kept missing
            splits. Before spending more time on the model, I had to give the
            camera a consistent view of the panel. Two dedicated lights made
            that possible.
          </p>
          <p>
            Before that, I spent four months at Cargill in Guelph, designing
            equipment around a running plant. Operators showed me where a frame
            would get in the way and where maintenance needed room to work.
          </p>
          <p>
            I’m interested in mechanical design, robotics and manufacturing
            automation roles where I can stay involved through the first build
            and the tests that follow.
          </p>
          <div className="actions">
            <a className="btn solid" href="/experience">
              Experience
            </a>
            <a className="btn" href={linkedin}>
              LinkedIn
            </a>
          </div>
        </div>
        <figure>
          <img
            src={src('wichita')}
            alt="Avneet presenting his work at Cargill"
          />
          <figcaption>
            Presenting my conveyor project in Wichita, Kansas.
          </figcaption>
        </figure>
      </section>
      <Skills />
    </>
  )
}
function Resume({ portfolio = false }: { portfolio?: boolean }) {
  const file = portfolio ? pdf : '/resume.pdf'
  return (
    <section className="wrap document">
      <div>
        <div className="kicker">Avneet Aujla</div>
        <h1>
          {portfolio ? 'Project summary' : 'Résumé'}
          <span>.</span>
        </h1>
        <p>
          {portfolio
            ? 'Three projects from Toyota and Cargill in a printable portfolio.'
            : 'Mechanical engineering at the University of Guelph, with 12 months of experience at Toyota and Cargill.'}
        </p>
        <div className="actions">
          <a className="btn solid" download href={file}>
            <Download />
            Download PDF
          </a>
          <a className="btn" href={file}>
            Open PDF
          </a>
        </div>
        <a className="txt" href={portfolio ? '/resume' : '/portfolio-pdf'}>
          {portfolio ? 'View résumé' : 'View project summary'}
        </a>
      </div>
      <a className="sheet" href={file} aria-label="Open document">
        {portfolio ? (
          [1, 2, 3].map((n) => (
            <img key={n} src={src('sheet' + n)} alt={'Portfolio page ' + n} />
          ))
        ) : (
          <img src={src('resume')} alt="Avneet Aujla engineering résumé" />
        )}
      </a>
    </section>
  )
}

function Photo({
  data,
  lead = false,
  onZoom,
}: {
  data: Figure
  lead?: boolean
  onZoom: (f: Figure) => void
}) {
  return (
    <figure
      className={'media ' + data[0]}
      id={data[0] === 'insight' ? 'optics' : undefined}
    >
      <button
        aria-label={'Enlarge image. ' + data[1]}
        onClick={() => onZoom(data)}
      >
        {data[0] === 'panel' ? (
          <Inspection alt={data[1]} />
        ) : (
          <img
            loading={lead ? 'eager' : 'lazy'}
            src={src(data[0])}
            alt={data[1]}
          />
        )}
        {data[0] === 'smc-vex' && <PilotLabel />}
        <span>
          <ZoomIn size={20} />
        </span>
      </button>
      <Caption data={data} />
      {lead && data[0] === 'render-fixture' && (
        <a className="credit compare-prints" href="#original-prints">
          Compare the prototype photos ↓
        </a>
      )}
    </figure>
  )
}
function Lightbox({ data, close }: { data: Figure; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label="Enlarged project image"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <figure>
        <img className={data[0]} src={src(data[0])} alt={data[1]} />
        <Caption
          data={
            data[0] === 'panel'
              ? [
                  'panel',
                  'Original photograph of the panel with both areas of damage circled.',
                ]
              : data
          }
        />
      </figure>
      <button aria-label="Close image" onClick={close}>
        <X />
      </button>
    </dialog>
  )
}
function Study({ p }: { p: Project }) {
  const [zoom, open] = useState<Figure | null>(null)
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  const hero: Figure = [
    p.cover[0],
    (p.kind === 'Concept' ? 'Concept rendering. ' : '') + p.cover[1],
  ]
  return (
    <article className="study wrap">
      <nav className="crumb">
        <a href="/projects">Projects</a>
        <span>/</span>
        <a href={'/projects?company=' + p.client}>{org[p.client]}</a>
      </nav>
      {p.slug === 'robotic-systems' ? (
        <Robotics project={p} />
      ) : (
        <>
          <div className="lead">
            <div>
              <div className="kicker">{p.discipline}</div>
              <h1>
                {p.title}
                <span>.</span>
              </h1>
              <p>{p.summary}</p>
              <div className="highlight">
                <strong>{p.stat[0]}</strong> <span>{p.stat[1]}</span>
              </div>
              {p.video && (
                <a className="plain" href="#demo">
                  <Play size={16} />
                  Watch demo
                </a>
              )}
            </div>
            <Photo lead data={hero} onZoom={open} />
          </div>
          <div className="story">
            <aside>
              <h2>My role</h2>
              <p>{p.role}</p>
              <h2>Tools & methods</h2>
              <p>{p.tools.join(' · ')}</p>
              {p.report ? (
                <a className="plain" href={'/' + p.report + '-excerpts.pdf'}>
                  <FileText />
                  Team report excerpts
                </a>
              ) : (
                <p className="note">
                  Proprietary drawings and plant records are omitted.
                </p>
              )}
            </aside>
            <div className="chapters">
              {p.video && (
                <section id="demo">
                  <h2>In motion</h2>
                  <div className="videos">
                    {p.video.map(([name, cap]) => (
                      <figure key={name}>
                        <video
                          onPlay={(e) => {
                            const current = e.currentTarget
                            document.querySelectorAll('video').forEach((v) => {
                              if (v !== current) v.pause()
                            })
                          }}
                          aria-label={cap}
                          src={'/media/' + name + '.mp4'}
                          poster={src(name + '-still')}
                          preload="none"
                          playsInline
                          controls
                          muted
                        />
                        <figcaption>{cap}</figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}
              {p.sections.map(([title, body, figs], i) => (
                <section
                  key={title}
                  id={
                    figs?.some(([name]) => name === 'tight')
                      ? 'original-prints'
                      : undefined
                  }
                >
                  <h2>{title}</h2>
                  <p>{body}</p>
                  {figs && (
                    <div className="photos">
                      {figs.map((f) => (
                        <Photo key={f[0]} data={f} onZoom={open} />
                      ))}
                    </div>
                  )}
                  <DetailVisual name={p.cover[0]} index={i} />
                </section>
              ))}
            </div>
          </div>
        </>
      )}
      <div className="after">
        <a className="plain" href="/projects">
          <LayoutGrid />
          All projects
        </a>
        <a href={pathOf(next)} className="next">
          <div>
            <span>Next project</span>
            <h3>{next.title}</h3>
          </div>
          <img src={src(next.cover[0])} alt="" />
        </a>
      </div>
      {zoom && <Lightbox data={zoom} close={() => open(null)} />}
    </article>
  )
}

function Content({ path }: { path: string }) {
  switch (path) {
    case '/':
      return (
        <>
          <Hero />
          <Listing home />
          <Experience home />
        </>
      )
    case '/work':
    case '/projects':
      return <Listing />
    case '/experience':
      return <Experience />
    case '/about':
      return <About />
    case '/skills':
      return <Skills standalone />
    case '/portfolio-pdf':
      return <Resume portfolio />
    case '/resume':
      return <Resume />
    default: {
      const p = projects.find((p) => path === pathOf(p))
      return p ? (
        <Study p={p} />
      ) : (
        <section className="wrap head missing">
          <h1>
            Page not found<span>.</span>
          </h1>
          <a className="btn solid" href="/projects">
            Explore projects
          </a>
        </section>
      )
    }
  }
}
export function App({ path }: { path: string }) {
  useEffect(() => {
    document.title =
      (pages.find((r) => r[0] === path)?.[1] || 'Page not found') +
      ' | Avneet Aujla'
    if (location.hash)
      document.getElementById(location.hash.substring(1))?.scrollIntoView()
  }, [path])
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main">
        <Content path={path} />
      </main>
      <Footer />
    </div>
  )
}
