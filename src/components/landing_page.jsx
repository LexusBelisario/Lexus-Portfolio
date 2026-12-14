import { Fragment, useEffect, useRef, useState } from 'react'
import github_icon from '../assets/icons/github.svg'
import linkedin_icon from '../assets/icons/linkedin.svg'
import george from '../assets/beatles/george.svg'
import paul from '../assets/beatles/paul.svg'
import ringo from '../assets/beatles/ringo.svg'
import lennon from '../assets/beatles/lennon.svg'
import zebraCrossing from '../assets/beatles/zebra_crossing.svg'
import hereComesTheSun from '../assets/beatles/herecomesthesun.svg'
import { useScrollVars } from '../hooks/scroll'
import { useTheme } from '../hooks/theme'
import { COVERS, coverAlt } from '../data/covers'
import { fileStem, urlsByStem } from '../utils/assets'
import './entrance.css'
import './theme.css'

const titles = [
  'Software Developer',
  'Fullstack Developer',
  'BS Computer Engineering',
  'Humanities And Social Sciences',
]

const rareTitle = 'Future Lawyer?'
const rareChance = 0.10

const TYPE_SPEED = 80
const DELETE_SPEED = 40
const HOLD_TIME = 1800
const PAUSE_TIME = 500
const TYPE_START = 1300

const NAME = 'Lexus Belisario'

const PAUL_CLICKS = 4
const PAUL_WINDOW = 1500
const JOHN_CLICKS = 4

const HERO_KICKER = {
  abbey: 'ARTIST',
  rubbersoul: 'TONIGHT',
  revolver: 'ARTIST',
  letitbe: 'ARTIST',
}

const STACK_LINE = 'React · FastAPI · PostgreSQL'

const TILTS = ['4deg', '-3deg', '2deg', '-5deg']

const revolverFiles = import.meta.glob('../assets/beatles/revolver/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

const REVOLVER_ART = urlsByStem(revolverFiles)

const letItBeFiles = import.meta.glob(
  '../assets/portraits/letitbe/*.{svg,png,jpg,jpeg,webp}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
)

const firstName = (path) => fileStem(path).split(/[_\s-]/)[0]

const LETITBE_ART = urlsByStem(letItBeFiles, firstName)

const ART_SETS = {
  revolver: REVOLVER_ART,
  letitbe: LETITBE_ART,
}

const LETITBE_SLOTS = {
  John: { left: '28.4%', width: '21%', bottom: '58.8%' },
  Paul: { left: '50.6%', width: '21%', bottom: '58.8%' },
  Ringo: { left: '28.4%', width: '21%', bottom: '10%' },
  George: { left: '50.6%', width: '21%', bottom: '10%' },
}

const nameWords = NAME.split(' ').map((word, index, all) => ({
  word,
  offset: all.slice(0, index).join(' ').length + (index > 0 ? 1 : 0),
}))

const socials = [
  {
    label: 'LinkedIn',
    src: linkedin_icon,
    href: 'https://www.linkedin.com/in/lexus-john-belisario/',
  },
  {
    label: 'GitHub',
    src: github_icon,
    href: 'https://github.com/LexusBelisario',
  },
]

const band = [
  {
    name: 'George',
    label: 'George',
    src: george,
    left: '12.8%',
    width: '22.4%',
    bottom: '35%',
    hoverShadow:
      'hover:drop-shadow-[0_0_12px_rgba(120,180,140,0.9)]',
  },
  {
    name: 'Paul',
    label: 'Paul - My Favorite Beatle',
    src: paul,
    left: '33.6%',
    width: '16.8%',
    bottom: '37%',
    hoverShadow:
      'hover:drop-shadow-[0_0_14px_rgba(255,210,70,1)]',
  },
  {
    name: 'Ringo',
    label: 'Ringoooo',
    src: ringo,
    left: '56.5%',
    width: '17.4%',
    bottom: '37%',
    hoverShadow:
      'hover:drop-shadow-[0_0_12px_rgba(100,170,220,0.9)]',
  },
  {
    name: 'John',
    label: 'John Lennon - my 2nd favorite',
    src: lennon,
    left: '77%',
    width: '16.5%',
    bottom: '36%',
    hoverShadow:
      'hover:drop-shadow-[0_0_12px_rgba(170,130,200,0.9)]',
  },
]

function AnimatedName() {
  return (
    <h1
      aria-label={NAME}
      className="hero-name font-display text-6xl leading-[0.9] text-ink sm:text-7xl lg:text-[min(8.5rem,11vh)]"
    >
      {nameWords.map(({ word, offset }, index) => (
        <Fragment key={word}>
          {index > 0 ? ' ' : null}
          <span aria-hidden="true" className="block whitespace-nowrap">
            {[...word].map((char, charIndex) => (
              <span
                key={charIndex}
                className="enter-char inline-block"
                style={{ '--i': offset + charIndex }}
              >
                {char}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </h1>
  )
}

function AlbumCover({ theme }) {
  const src = COVERS[theme]

  if (!src) return null

  return (
    <img
      key={theme}
      src={src}
      alt={coverAlt(theme)}
      className="theme-swap mb-2 size-24 shrink-0 border border-line object-cover lg:size-28"
    />
  )
}

export default function LandingPage() {
  const sectionRef = useRef(null)
  useScrollVars(sectionRef)

  const { theme, revolver, toggleRevolver } = useTheme()

  const [text, setText] = useState('')
  const [target, setTarget] = useState(titles[0])
  const [isDeleting, setIsDeleting] = useState(false)
  const nextIndex = useRef(1)
  const [ready, setReady] = useState(false)

  const paulClicks = useRef({ count: 0, last: 0 })
  const johnClicks = useRef({ count: 0, last: 0 })

  const countClick = (ref, needed) => {
    const now = Date.now()
    const state = ref.current

    state.count = now - state.last > PAUL_WINDOW ? 1 : state.count + 1
    state.last = now

    if (state.count !== needed) return false

    state.count = 0
    return true
  }

  const handlePaulClick = () => {
    if (countClick(paulClicks, PAUL_CLICKS)) window.location.href = '/secret'
  }

  const handleJohnClick = () => {
    if (countClick(johnClicks, JOHN_CLICKS)) toggleRevolver()
  }

  const memberHandlers = {
    Paul: handlePaulClick,
    John: handleJohnClick,
  }

  const handleMemberKey = (handler) => (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handler()
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), TYPE_START)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!ready) return undefined

    let delay = isDeleting ? DELETE_SPEED : TYPE_SPEED
    let action

    if (!isDeleting && text === target) {
      delay = HOLD_TIME
      action = () => setIsDeleting(true)
    } else if (isDeleting && text === '') {
      delay = PAUSE_TIME

      action = () => {
        if (Math.random() < rareChance) {
          setTarget(rareTitle)
        } else {
          setTarget(titles[nextIndex.current])
          nextIndex.current = (nextIndex.current + 1) % titles.length
        }

        setIsDeleting(false)
      }
    } else {
      action = () =>
        setText(
          target.slice(
            0,
            text.length + (isDeleting ? -1 : 1)
          )
        )
    }

    const timer = setTimeout(action, delay)

    return () => clearTimeout(timer)
  }, [ready, text, target, isDeleting])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="landing relative flex min-h-screen w-full"
    >
      <div className="hero-bg relative flex-1 overflow-hidden">
        <span className="hero-light" aria-hidden="true" />
        <div className="enter-curtain" aria-hidden="true" />

        <div className="leave-up relative z-10 px-5 pt-24 sm:px-12 lg:pr-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="hero-heading flex flex-col gap-3">
              <span
                key={theme}
                className="hero-kicker enter-up font-meta text-sm tracking-[0.14em]"
                style={{ '--at': '0.3s' }}
              >
                {HERO_KICKER[theme]}
              </span>
              <AnimatedName />
            </div>

            <div
              className="hero-now enter-up flex flex-col gap-2 md:max-w-sm md:items-end md:pt-8 md:text-right"
              style={{ '--at': '1s' }}
            >
              <AlbumCover theme={theme} />
              <span className="hero-kicker font-meta text-sm tracking-[0.14em]">NOW PLAYING</span>
              <p className="text-2xl italic text-ink lg:text-3xl">
                <span>{text}</span>

                <span className="ml-0.5 inline-block h-[1em] w-0.5 animate-pulse bg-ink align-middle motion-reduce:animate-none" />

                <span className="invisible">
                  {target.slice(text.length)}
                </span>
              </p>
              <span className="font-meta text-sm text-ink">{STACK_LINE}</span>
              <div className="mt-3 flex items-center gap-3 md:justify-end">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex size-11 items-center justify-center rounded-full border border-line bg-paper transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none"
                  >
                    <img src={social.src} alt="" className="size-6" />
                  </a>
                ))}
                <a
                  href="https://open.spotify.com/track/6dGnYIeXmHdcikdzNNDMm2?si=e459eb722d5943e2"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Listen to Here Comes the Sun on Spotify"
                  className="ml-1 flex h-11 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <span className="sun-code" style={{ '--sun-src': `url("${hereComesTheSun}")` }} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stage leave-down absolute bottom-0 left-1/2 aspect-780/355 w-[125%] -translate-x-1/2 sm:w-[min(95%,1350px)]">
          <img
            src={zebraCrossing}
            alt=""
            className="hero-crossing enter-rise absolute bottom-0 left-0 w-full"
          />

          {theme === 'letitbe' ? (
            <p aria-hidden="true" className="letitbe-title theme-swap">
              {NAME}
            </p>
          ) : null}

          {band.map((member, index) => {
            const handler = memberHandlers[member.name]
            const artSet = ART_SETS[theme]
            const themedArt = artSet?.[member.name.toLowerCase()]
            const art = themedArt ?? member.src
            const isFallback = Boolean(artSet) && !themedArt

            if (import.meta.env.DEV && isFallback) {
              console.warn(`No ${theme} art for ${member.name}`, Object.keys(artSet))
            }
            const shadow = revolver ? '' : member.hoverShadow
            const isLetItBe = theme === 'letitbe'
            const slot = isLetItBe ? LETITBE_SLOTS[member.name] : member

            return (
              <div
                key={member.name}
                className="hero-frame absolute"
                style={{
                  left: slot.left,
                  width: slot.width,
                  bottom: slot.bottom,
                  '--tilt': TILTS[index],
                }}
              >
                <img
                  key={artSet ? theme : 'abbey'}
                  src={art}
                  alt={member.name}
                  {...(handler
                    ? {
                        role: 'button',
                        tabIndex: 0,
                        onClick: handler,
                        onKeyDown: handleMemberKey(handler),
                      }
                    : {})}
                  className={`
                    hero-member
                    ${isFallback ? 'is-fallback' : ''}
                    ${isLetItBe ? 'theme-swap' : 'enter-walk'}
                    peer block h-auto w-full origin-bottom
                    cursor-pointer
                    transition-all duration-300
                    hover:-translate-y-3
                    hover:rotate-2
                    focus-visible:-translate-y-3
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-ink
                    ${shadow}
                    motion-reduce:transition-none
                  `}
                  style={{ '--i': band.length - 1 - index }}
                />
                <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden -translate-x-1/2 whitespace-nowrap bg-ink px-3 py-1.5 font-meta text-sm text-paper opacity-0 transition-all duration-300 peer-hover:-translate-y-3 peer-hover:opacity-100 peer-focus-visible:-translate-y-3 peer-focus-visible:opacity-100 motion-reduce:transition-none sm:block sm:text-base">
                  {member.label}
                </span>
              </div>
            )
          })}
        </div>

        <div
          className="enter-fade absolute bottom-3 right-4 z-10 hidden sm:block"
          style={{ '--at': '2.8s' }}
        >
          <a
            href="#about"
            className="leave-fade flex items-center gap-2 font-meta text-lg tracking-wide text-on-road transition-opacity hover:opacity-80"
          >
            SIDE A BEGINS BELOW
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}