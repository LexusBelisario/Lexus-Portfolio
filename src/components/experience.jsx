import { useState } from 'react'
import { useInView } from '../hooks/scroll'
import {
  education,
  work,
  spotify,
  activeStack,
  exploring,
  aiTools,
} from '../data/experience'
import './experience.css'

const delay = (ms) => ({ '--d': Math.min(ms, 480) })

function SpotifyCode({ src, href, label }) {
  const [failed, setFailed] = useState(false)

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="sp-link block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      {failed ? (
        <span className="inline-flex h-full items-center border border-line px-5 font-meta text-sm font-bold tracking-widest">
          LISTEN ON SPOTIFY
        </span>
      ) : (
        <>
          <span
            className="sp-code"
            style={{ '--sp-src': `url("${src}")` }}
          />
          <img
            src={src}
            alt=""
            onError={() => setFailed(true)}
            className="pointer-events-none absolute size-0 opacity-0"
            aria-hidden="true"
          />
        </>
      )}
    </a>
  )
}

function TechIcon({ tech }) {
  const [failed, setFailed] = useState(!tech.src)

  if (failed) {
    return (
      <span className="flex size-full items-center justify-center border border-line font-meta text-[0.55rem] font-bold">
        {tech.label.slice(0, 2)}
      </span>
    )
  }

  return (
    <img
      src={tech.src}
      alt=""
      onError={() => setFailed(true)}
      className="size-full object-contain"
    />
  )
}

function StackList({ title, items, baseDelay }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="reveal font-meta text-xs font-bold tracking-[0.14em] text-accent uppercase" style={delay(baseDelay)}>
        {title}
      </h4>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
        {items.map((tech, index) => (
          <li
            key={tech.label}
            className="reveal flex items-center gap-2.5 text-base"
            style={delay(baseDelay + 40 + index * 30)}
          >
            <span className="size-6 shrink-0">
              <TechIcon tech={tech} />
            </span>
            {tech.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Credits({ items, baseDelay }) {
  return (
    <ol className="flex flex-col">
      {items.map((item, index) => (
        <li
          key={item.place}
          className="reveal flex flex-col gap-1 border-b border-line py-5 first:pt-0"
          style={delay(baseDelay + index * 80)}
        >
          <p className="text-lg font-bold leading-snug">{item.place}</p>
          <p>{item.detail}</p>
          {item.location ? <p className="text-muted">{item.location}</p> : null}
          <p className="mt-1 flex items-center gap-2 font-meta text-sm text-muted">
            {item.period}
            {item.period.endsWith('Present') ? (
              <span className="exp-live" aria-hidden="true" />
            ) : null}
          </p>
        </li>
      ))}
    </ol>
  )
}

function Column({ title, index, children }) {
  return (
    <div
      className={`flex flex-col gap-6 ${index > 0 ? 'border-t border-line pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0' : ''}`}
    >
      <h3
        className="reveal theme-heading font-heading text-3xl leading-none"
        style={delay(index * 100)}
      >
        {title}
      </h3>
      {children}
    </div>
  )
}

export default function Experience() {
  const [sectionRef, inView] = useInView(0, '0px 0px -22% 0px', true)

  return (
    <section
      ref={sectionRef}
      id="experience"
      className={`relative w-full border-t border-line bg-paper text-ink ${inView ? 'about-in' : ''}`}
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-14 px-6 py-24 sm:px-10">
        <div className="reveal flex flex-wrap items-end justify-between gap-4" style={delay(0)}>
          <div className="flex flex-col gap-2">
            <span className="font-meta text-sm tracking-[0.14em]">TRACK 02 · BACK COVER</span>
            <h2 className="theme-heading font-heading text-5xl leading-none sm:text-6xl">
              Experiences &amp; Skills
            </h2>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-3 lg:gap-0">
          <Column title="Education" index={0}>
            <Credits items={education} baseDelay={120} />
          </Column>

          <Column title="Work" index={1}>
            <Credits items={work} baseDelay={200} />
            <div className="reveal mt-2 flex flex-col gap-2" style={delay(360)}>
              <span className="font-meta text-xs tracking-[0.14em] text-muted">NOW SPINNING</span>
              <div className="relative h-12">
                <SpotifyCode
                  key={spotify.src}
                  src={spotify.src}
                  href={spotify.href}
                  label={spotify.label}
                />
              </div>
            </div>
          </Column>

          <Column title="Instruments" index={2}>
            <StackList title="Active Stack" items={activeStack} baseDelay={240} />
            <StackList title="Currently Exploring" items={exploring} baseDelay={320} />
            <div className="flex flex-col gap-3 border-t border-line pt-6">
              <StackList title="AI-Assisted Development" items={aiTools} baseDelay={400} />
              <p className="reveal text-sm leading-relaxed text-muted" style={delay(460)}>
                ChatGPT and Claude via their web interfaces for development support and technical research.
              </p>
            </div>
          </Column>
        </div>
      </div>
    </section>
  )
}