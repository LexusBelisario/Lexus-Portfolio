import Navbar from './components/navbar'
import Spine from './components/spine'
import LandingPage from './components/landing_page'
import AboutMe from './components/about_me'
import Experience from './components/experience'
import Projects from './components/projects'
import Contact from './components/contact'
import Secret from './components/secret'
import { useSmoothAnchors } from './hooks/scroll'

export default function App() {
  useSmoothAnchors()

  if (window.location.pathname.replace(/\/+$/, '') === '/secret') {
    return <Secret />
  }

  return (
    <>
      <Spine />
      <Navbar />
      <main className="pl-9 sm:pl-14">
        <LandingPage />
        <AboutMe />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  )
}