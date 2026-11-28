import { useCallback, useRef, useState } from 'react'
import { useInView } from '../hooks/scroll'
import { groups } from '../data/projects'
import ProjectModal from './project_modal'

const LEAD = { id: 'blgf', cover: 1 }

const SIDES = [
  { group: 'work', letter: 'A', name: 'Side A', subtitle: 'Work' },
  { group: 'school', letter: 'B', name: 'Side B', subtitle: 'School' },
  { group: 'personal', letter: 'BT', name: 'Bonus Track', subtitle: 'Personal' },
]

const MAX_DELAY = 360

const showPlaceholders = import.meta.env.DEV

const delay = (ms) => ({ '--d': Math.min(ms, MAX_DELAY) })

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink'

const MONTH_DATE = /([A-Za-z]+)(?:\s+\d{1,2},)?\s+(\d{4})/

const shortDate = (part) => {
  const match = part.match(MONTH_DATE)
  if (!match) return { text: part.trim(), year: null, month: null }

  return { text: `${match[1].slice(0, 3)} ${match[2]}`, month: match[1].slice(0, 3), year: match[2] }
}

const formatPeriod = (period) => {
  const [startRaw, endRaw] = period.split(/\s+-\s+/)
  const start = shortDate(startRaw)

  if (!endRaw) return start.text

  const end = shortDate(endRaw)

  if (start.year && start.year === end.year) {
    return `${start.month} – ${end.text}`
  }

  return `${start.text} – ${end.text}`
}

const isLive = (period) => period.endsWith('Present')

const projectsById = Object.fromEntries(
  groups.flatMap((group) => group.projects.map((project) => [project.id, project])),
)

const lead = projectsById[LEAD.id]

const sides = SIDES.map((side) => {
  const group = groups.find((item) => item.id === side.group)
  const projects = group ? group.projects : []
  const ordered =
    lead && projects.includes(lead)
      ? [lead, ...projects.filter((project) => project !== lead)]
      : projects

  const tracks = ordered.map((project, index) => ({
    project,
    number: side.letter === 'BT' ? (ordered.length > 1 ? `BT${index + 1}` : 'BT') : `${side.letter}${index + 1}`,
  }))

  return {
    ...side,
    tracks: tracks.filter((track) => track.project !== lead),
    total: tracks.length,
    leadNumber: tracks.find((track) => track.project === lead)?.number ?? null,
  }
})

const totalTracks = sides.reduce((sum, side) => sum + side.total, 0)
const leadNumber = sides.find((side) => side.leadNumber)?.leadNumber ?? 'A1'

function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, inView] = useInView(0, '0px 0px -12% 0px', true)

  return (
    <Tag ref={ref} className={`${className} ${inView ? 'about-in' : ''}`} {...rest}>
      {children}
    </Tag>
  )
}

function LiveMark() {
  return (
    <span className="relative inline-flex size-2" aria-hidden="true">
      <span className="absolute inset-0 rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
      <span className="relative size-full rounded-full bg-accent" />
    </span>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d="M7 4.5v15l13-7.5-13-7.5Z" />
    </svg>
  )
}

function TechIcon({ tech, size = 'size-5' }) {
  const [failed, setFailed] = useState(!tech.src)

  if (failed) {
    return (
      <span
        title={tech.label}
        className={`${size} flex items-center justify-center border border-line font-meta text-[0.55rem] font-bold`}
      >
        {tech.label.slice(0, 2)}
      </span>
    )
  }

  return (
    <img
      src={tech.src}
      alt={tech.label}
      title={tech.label}
      onError={() => setFailed(true)}
      className={`${size} object-contain ${tech.chip ? 'rounded-sm bg-white p-0.5' : ''}`}
    />
  )
}

function StackIcons({ stack, size }) {
  if (!stack.length) return null

  return (
    <ul className="flex flex-wrap items-center gap-2.5" aria-label="Tech stack">
      {stack.map((tech) => (
        <li key={tech.label}>
          <TechIcon tech={tech} size={size} />
        </li>
      ))}
    </ul>
  )
}

function useModal() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const originRef = useRef(null)

  return { open, setOpen, close, originRef }
}

function LeadSingle({ project }) {
  const { title, period, stack, description, more } = project
  const { open, setOpen, close, originRef } = useModal()
  const cover = more?.gallery?.[LEAD.cover] || more?.gallery?.find(Boolean) || ''

  return (
    <Reveal>
      <article
        ref={originRef}
        className="reveal grid gap-8 border border-line bg-ink/[0.04] p-6 sm:p-10 lg:grid-cols-12"
        style={delay(80)}
      >
        <div className="flex flex-col gap-5 lg:col-span-7">
          <p className="font-meta text-sm font-bold tracking-[0.14em] text-accent">
            LEAD SINGLE · {leadNumber}
          </p>

          <h3 className="theme-heading font-heading text-4xl leading-none sm:text-5xl">{title}</h3>

          <p className="max-w-[60ch] text-lg leading-relaxed">{description}</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-meta text-sm">
            <span className="flex items-center gap-2">
              {formatPeriod(period)}
              {isLive(period) ? <LiveMark /> : null}
            </span>
            <StackIcons stack={stack} size="size-6" />
          </div>

          {more ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              className={`mt-2 inline-flex w-fit cursor-pointer items-center gap-3 bg-ink px-5 py-3 font-meta text-sm font-bold tracking-wide text-paper transition-opacity hover:opacity-85 motion-reduce:transition-none ${focusRing}`}
            >
              <PlayIcon />
              Read session notes
            </button>
          ) : null}
        </div>

        <div className="lg:col-span-5">
          {cover ? (
            <img
              src={cover}
              alt={`${title} screenshot`}
              loading="lazy"
              className="aspect-video w-full border border-line object-cover object-top lg:aspect-auto lg:h-full"
            />
          ) : (
            <div className="flex aspect-video items-center justify-center border border-dashed border-line font-meta text-sm text-muted">
              Screenshot to be added
            </div>
          )}
        </div>
      </article>

      {open ? <ProjectModal project={project} originRef={originRef} onClose={close} /> : null}
    </Reveal>
  )
}

function TrackRow({ track, index }) {
  const { project, number } = track
  const { title, period, stack, more } = project
  const { open, setOpen, close, originRef } = useModal()

  const cells = (
    <>
      <span className="relative font-meta text-sm text-accent">
        <span className={more ? 'transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none' : ''}>
          {number}
        </span>
        {more ? (
          <span className="absolute inset-0 flex items-center opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
            <PlayIcon />
          </span>
        ) : null}
      </span>

      <span className="min-w-0 text-lg leading-snug sm:text-xl">{title}</span>

      <span className="col-start-2 flex items-center gap-2 font-meta text-sm text-muted md:col-start-auto">
        {formatPeriod(period)}
        {isLive(period) ? <LiveMark /> : null}
      </span>

      <span className="col-start-2 md:col-start-auto md:justify-self-end">
        <StackIcons stack={stack} />
      </span>
    </>
  )

  const rowLayout =
    'grid w-full grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-4 gap-y-2 border-b border-line py-5 text-left md:grid-cols-[4rem_minmax(0,1fr)_13rem_14rem] md:gap-x-6'

  return (
    <li ref={originRef} className="reveal" style={delay(index * 60)}>
      {more ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`${number}, ${title}. Read session notes`}
          className={`group ${rowLayout} cursor-pointer transition-colors hover:bg-ink/[0.05] focus-visible:bg-ink/[0.05] motion-reduce:transition-none ${focusRing}`}
        >
          {cells}
        </button>
      ) : (
        <div className={rowLayout}>
          {cells}
          {showPlaceholders ? (
            <span className="col-start-2 w-fit border border-line px-2 py-0.5 font-meta text-[0.7rem] uppercase tracking-widest text-muted md:col-span-3">
              Notes soon
            </span>
          ) : null}
        </div>
      )}

      {open ? <ProjectModal project={project} originRef={originRef} onClose={close} /> : null}
    </li>
  )
}

function Side({ side }) {
  const headingId = `side-${side.group}`

  if (!side.tracks.length) return null

  return (
    <Reveal as="section" className="flex flex-col" aria-labelledby={headingId}>
      <div className="reveal flex items-baseline justify-between gap-4 border-b-2 border-line pb-3" style={delay(0)}>
        <h3 id={headingId} className="font-meta text-sm font-bold tracking-[0.14em] uppercase">
          {side.name} · {side.subtitle}
        </h3>
        <span className="font-meta text-sm text-muted">
          {side.total} {side.total === 1 ? 'TRACK' : 'TRACKS'}
          {side.leadNumber ? ` · ${side.leadNumber} ABOVE` : ''}
        </span>
      </div>

      <ol className="flex flex-col">
        {side.tracks.map((track, index) => (
          <TrackRow key={track.project.id} track={track} index={index + 1} />
        ))}
      </ol>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full border-t border-line bg-paper text-ink"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-14 px-6 py-24 sm:px-10">
        <Reveal>
          <div className="reveal flex flex-wrap items-end justify-between gap-4" style={delay(0)}>
            <div className="flex flex-col gap-2">
              <span className="font-meta text-sm tracking-[0.14em]">TRACK 03</span>
              <h2 className="theme-heading font-heading text-5xl leading-none sm:text-6xl">My Projects</h2>
            </div>
            <span className="font-meta text-sm text-muted">
              {totalTracks} TRACKS · 2 SIDES + BONUS
            </span>
          </div>
        </Reveal>

        {lead ? <LeadSingle project={lead} /> : null}

        {sides.map((side) => (
          <Side key={side.group} side={side} />
        ))}
      </div>
    </section>
  )
}