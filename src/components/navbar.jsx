import { useEffect, useRef, useState } from 'react'
import { resume } from '../data/contact'
import { useTheme } from '../hooks/theme'
import './entrance.css'

const links = [
  { label: 'About Me', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const NAV_BRAND = {
  abbey: 'LB-2025 · STEREO',
  basement: 'LB-2025 · AFTER HOURS',
  revolver: 'LB-2025 · MONO',
  'revolver-night': 'LB-2025 · MONO',
}

const sectionIds = ['home', ...links.map((link) => link.href.slice(1))]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink'

function useActiveSection(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      let current = ''

      for (const id of ids) {
        const node = document.getElementById(id)
        if (node && node.getBoundingClientRect().top <= line) current = id
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4

      if (atBottom) current = ids[ids.length - 1]

      setActive(current)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ids])

  return active
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      className="size-5"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

function MenuIcon({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      className="size-5"
    >
      {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  )
}

function NightToggle({ index }) {
  const { night, toggleNight } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleNight}
      aria-pressed={night}
      aria-label={night ? 'Switch to day mode' : 'Switch to night mode'}
      title={night ? 'Day mode' : 'Night mode'}
      style={{ '--i': index }}
      className={`enter-link flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-ink hover:text-paper motion-reduce:transition-none ${focusRing}`}
    >
      {night ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

function NavLink({ link, active, index, onNavigate, className = '' }) {
  return (
    <a
      href={link.href}
      onClick={onNavigate}
      style={{ '--i': index }}
      aria-current={active === link.href.slice(1) ? 'location' : undefined}
      className={`enter-link relative transition-opacity after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:opacity-70 aria-[current=location]:after:scale-x-100 motion-reduce:after:transition-none ${focusRing} ${className}`}
    >
      {link.label}
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 40)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const { theme } = useTheme()
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = (event) => {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)

    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const solid = scrolled || menuOpen

  return (
    <header
      className={`enter-nav fixed left-9 right-0 top-0 z-50 border-b sm:left-14 transition-colors duration-300 motion-reduce:transition-none ${
        solid ? 'border-line bg-paper' : 'border-line bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="flex items-center justify-between gap-4 px-5 py-2.5 font-meta text-ink sm:px-12 sm:py-4 lg:pr-24"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className={`enter-link text-sm font-bold tracking-[0.12em] ${focusRing}`}
          style={{ '--i': 0 }}
        >
          {NAV_BRAND[theme]}
        </a>

        <div className="hidden items-center gap-6 text-lg md:flex">
          {links.map((link, index) => (
            <NavLink key={link.href} link={link} active={active} index={index} />
          ))}
          <a
            href={resume.href}
            download=""
            style={{ '--i': links.length }}
            className={`enter-link border border-line px-4 py-2 transition-colors hover:bg-ink hover:text-paper motion-reduce:transition-none ${focusRing}`}
          >
            {resume.label}
          </a>
          <NightToggle index={links.length + 1} />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <NightToggle index={1} />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            style={{ '--i': 2 }}
            className={`enter-link flex size-11 cursor-pointer items-center justify-center border border-line text-ink ${focusRing}`}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-line bg-paper px-5 pb-6 font-meta text-ink md:hidden"
      >
        <ul className="flex flex-col">
          {links.map((link, index) => (
            <li key={link.href} className="border-b border-line">
              <NavLink
                link={link}
                active={active}
                index={index}
                onNavigate={closeMenu}
                className="block py-4 text-lg after:hidden aria-[current=location]:font-bold"
              />
            </li>
          ))}
        </ul>
        <a
          href={resume.href}
          download=""
          onClick={closeMenu}
          className={`mt-5 flex w-full items-center justify-center bg-ink px-4 py-3.5 font-bold text-paper ${focusRing}`}
        >
          Download {resume.label}
        </a>
      </div>
    </header>
  )
}