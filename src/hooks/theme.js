import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

const NIGHT_KEY = 'lb-night'
const REVOLVER_FONTS =
  'https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;600;800;900&display=swap'

export const THEME_LABELS = {
  abbey: 'Abbey Road',
  basement: 'Blue Lights in the Basement',
  revolver: 'Revolver',
  'revolver-night': 'Revolver (Night)',
}

const THEME_COLORS = {
  abbey: '#a5c4d4',
  basement: '#0e1a2b',
  revolver: '#ffffff',
  'revolver-night': '#0b0b0b',
}

const listeners = new Set()
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

const readSavedNight = () => {
  try {
    const saved = localStorage.getItem(NIGHT_KEY)
    return saved === null ? null : saved === '1'
  } catch {
    return null
  }
}

const saveNight = (night) => {
  try {
    localStorage.setItem(NIGHT_KEY, night ? '1' : '0')
  } catch {
    return
  }
}

let state = {
  night: readSavedNight() ?? darkQuery.matches,
  revolver: false,
}

const resolveTheme = ({ night, revolver }) => {
  if (revolver) return night ? 'revolver-night' : 'revolver'
  return night ? 'basement' : 'abbey'
}

let revolverFontsLoaded = false

const loadRevolverFonts = () => {
  if (revolverFontsLoaded) return
  revolverFontsLoaded = true

  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = REVOLVER_FONTS
  document.head.appendChild(link)
}

const applyTheme = () => {
  const theme = resolveTheme(state)
  const root = document.documentElement

  root.dataset.theme = theme
  root.style.colorScheme = state.night ? 'dark' : 'light'

  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', THEME_COLORS[theme])

  if (state.revolver) loadRevolverFonts()
}

const commit = (patch) => {
  state = { ...state, ...patch }
  applyTheme()
  flushSync(() => listeners.forEach((listener) => listener()))
}

const update = (patch) => {
  if (!document.startViewTransition || motionQuery.matches) {
    commit(patch)
    return
  }

  document.startViewTransition(() => commit(patch))
}

darkQuery.addEventListener('change', (event) => {
  if (readSavedNight() === null) update({ night: event.matches })
})

applyTheme()

export const toggleNight = () => {
  const night = !state.night
  saveNight(night)
  update({ night })
}

export const toggleRevolver = () => update({ revolver: !state.revolver })

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getSnapshot = () => state

export function useTheme() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot)
  const theme = resolveTheme(snapshot)

  return {
    ...snapshot,
    theme,
    label: THEME_LABELS[theme],
    toggleNight,
    toggleRevolver,
  }
}