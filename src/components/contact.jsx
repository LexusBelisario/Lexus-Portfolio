import { useState } from 'react'
import { useInView } from '../hooks/scroll'
import EndQuotes from './end_quotes'
import {
  resume,
  endQuotes,
  endQuoteInterval,
  socialsHeading,
  socials,
  builtWithHeading,
  builtWith,
  legal,
} from '../data/contact'
import './contact.css'

const delay = (ms) => ({ '--d': Math.min(ms, 480) })

const showPlaceholders = import.meta.env.DEV

const year = new Date().getFullYear()
const years = legal.since === year ? `${year}` : `${legal.since}–${year}`

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink'

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-[1.25em] shrink-0"
    >
      <path d="M12 3v12" />
      <path d="m7 11 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

function Social({ social, index }) {
  const { label, src, href } = social
  const external = href.startsWith('http')

  if (!href) {
    if (!showPlaceholders) return null

    return (
      <li className="reveal" style={delay(240 + index * 60)}>
        <span
          aria-disabled="true"
          className="flex items-center gap-4 border-b border-line py-4 text-muted"
        >
          <img src={src} alt="" className="size-6 object-contain opacity-50" />
          <span className="flex-1 text-lg">{label}</span>
          <span className="font-meta text-xs uppercase tracking-widest">Soon</span>
        </span>
      </li>
    )
  }

  return (
    <li className="reveal" style={delay(240 + index * 60)}>
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className={`group flex items-center gap-4 border-b border-line py-4 transition-colors hover:bg-ink/[0.05] motion-reduce:transition-none ${focusRing}`}
      >
        <img src={src} alt="" className="size-6 object-contain" />
        <span className="flex-1 text-lg">{label}</span>
        <ArrowIcon />
      </a>
    </li>
  )
}

function BuiltIcon({ tech }) {
  const [failed, setFailed] = useState(!tech.src)

  if (failed) {
    return (
      <span className="flex size-full items-center justify-center border border-line text-[0.55rem] font-bold">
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

function Record() {
  return (
    <div className="record" aria-hidden="true">
      <div className="record-disc">
        <div className="record-label">
          <div className="record-label-top">
            <span className="font-meta text-[0.55rem] tracking-[0.2em] sm:text-[0.65rem]">SIDE B · 33⅓ RPM</span>
            <span className="theme-heading font-heading text-base leading-none sm:text-xl">Lexus Belisario</span>
          </div>
          <span className="record-hole" />
          <div className="record-label-bottom">
            <span className="font-meta text-[0.55rem] tracking-[0.2em] sm:text-[0.65rem]">LB-2025</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Contact() {
  const [sectionRef, inView] = useInView(0, '0px 0px -10% 0px', true)

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className={`relative w-full border-t border-line bg-paper text-ink ${inView ? 'about-in' : ''}`}
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-20 px-6 pb-10 pt-24 sm:px-10">
        <EndQuotes quotes={endQuotes} interval={endQuoteInterval} />

        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal flex justify-center" style={delay(100)}>
            <Record />
          </div>

          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-2">
              <span className="reveal font-meta text-sm tracking-[0.14em]" style={delay(120)}>
                TRACK 04 · RUN-OUT GROOVE
              </span>
              <h2
                className="reveal theme-heading font-heading text-5xl leading-none sm:text-6xl"
                style={delay(160)}
              >
                Get In Touch
              </h2>
            </div>

            <div className="reveal flex flex-col gap-3" style={delay(200)}>
              <p className="font-meta text-sm text-muted">{resume.heading}</p>
              <a
                href={resume.href}
                download=""
                className={`inline-flex w-fit items-center gap-3 bg-ink px-6 py-3.5 font-meta text-base font-bold tracking-wide text-paper transition-opacity hover:opacity-85 motion-reduce:transition-none ${focusRing}`}
              >
                <DownloadIcon />
                {resume.button}
              </a>
            </div>

            <div className="flex flex-col gap-1">
              <p className="reveal font-meta text-sm text-muted" style={delay(220)}>
                {socialsHeading}
              </p>
              <ul className="flex flex-col border-t border-line">
                {socials.map((social, index) => (
                  <Social key={social.id} social={social} index={index} />
                ))}
              </ul>
            </div>
          </div>
        </div>

        <footer className="reveal flex flex-col gap-5 border-t border-line pt-6 font-meta text-xs uppercase tracking-[0.12em] sm:flex-row sm:items-center sm:justify-between" style={delay(400)}>
          <p>
            &copy; {years} {legal.owner} · {legal.rights}
          </p>
          <div className="flex flex-wrap items-center gap-3 normal-case tracking-normal">
            <span className="text-muted">{builtWithHeading}</span>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {builtWith.map((tech) => (
                <li key={tech.label} className="flex items-center gap-1.5">
                  <span className="size-4 shrink-0">
                    <BuiltIcon tech={tech} />
                  </span>
                  {tech.label}
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  )
}