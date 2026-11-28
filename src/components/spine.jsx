import { useTheme } from '../hooks/theme'
import './entrance.css'
import './theme.css'

const SPINE_TEXT = {
  abbey: 'SUPER DELUXE EDITION',
  basement: 'LATE SET · LIVE FROM THE BASEMENT',
  revolver: 'MONO · 1966 PRESSING',
  'revolver-night': 'MONO · 1966 PRESSING',
}

export default function Spine() {
  const { theme } = useTheme()

  return (
    <aside
      aria-hidden="true"
      className="enter-strip fixed inset-y-0 left-0 z-40 flex w-9 items-center justify-center overflow-hidden border-r border-line bg-strip sm:w-14"
    >
      <span
        key={theme}
        className="theme-swap rotate-180 whitespace-nowrap font-heading text-sm tracking-[0.3em] text-strip-ink [writing-mode:vertical-rl] sm:text-2xl"
      >
        {SPINE_TEXT[theme]}
      </span>
    </aside>
  )
}