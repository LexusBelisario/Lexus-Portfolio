import { useInView } from '../hooks/scroll'
import gradBear from '../assets/icons/gradbear.png'
import gradPic from '../assets/images/grad_pic.png'

const paragraphs = [
  'I am a BS Computer Engineering Graduate (2025) at Rizal Technological University - Pasig Campus, currently working as a Full-Stack Software Developer for a year. I also have 2 years of experience in programming/development, with different kinds of software and hardware integration.',
  'While I personally love Front-end development, and have a strong passion for improving website experiences, and bringing anything that you design to life, I am highly flexible, growth-oriented, and willing to learn and adapt to new programming languages, modern frameworks, tech stacks, and committed to continuously evolving alongside industry trends.',
]

const credits = [
  { label: 'Recorded at', value: 'Integrated GeoSys Development Inc.' },
  { label: 'Studied at', value: 'Rizal Technological University - Pasig' },
  { label: 'Produced by', value: 'Lexus Belisario' },
  { label: 'Instruments', value: 'React, Python, FastAPI, PostgreSQL, Docker' },
]

const delay = (ms) => ({ '--d': Math.min(ms, 480) })

export default function AboutMe() {
  const [sectionRef, inView] = useInView(0, '0px 0px -22% 0px', true)

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`relative w-full border-t border-line bg-paper text-ink ${inView ? 'about-in' : ''}`}
    >
      <div className="mx-auto grid w-full max-w-[1360px] gap-14 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-10 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <span className="reveal font-meta text-sm tracking-[0.14em]" style={delay(0)}>
              TRACK 01 · LINER NOTES
            </span>
            <div className="flex items-center gap-4">
              <h2
                className="reveal theme-heading font-heading text-5xl leading-none sm:text-6xl"
                style={delay(80)}
              >
                About Me
              </h2>
              <img
                src={gradBear}
                alt=""
                className="reveal-pop size-11 object-contain"
                style={delay(320)}
              />
            </div>
          </div>

          <div className="flex max-w-[62ch] flex-col gap-5 text-lg leading-relaxed">
            {paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 24)}
                className="reveal"
                style={delay(160 + index * 120)}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="reveal grid max-w-[62ch] grid-cols-1 border-t border-line font-meta text-sm sm:grid-cols-[10rem_minmax(0,1fr)]" style={delay(400)}>
            {credits.map((credit) => (
              <div key={credit.label} className="contents">
                <dt className="border-b border-line pt-3 font-bold sm:py-3">{credit.label}</dt>
                <dd className="m-0 border-b border-line pb-3 sm:py-3">{credit.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="m-0 flex w-full max-w-sm flex-col gap-3 justify-self-center lg:col-span-5 lg:max-w-md lg:justify-self-end">
          <div className="polaroid-tilt relative">
            <span
              className="tape reveal-pop absolute -top-[2.4%] left-1/2 z-10 h-[5.5%] w-[26%] -translate-x-1/2 -rotate-3"
              style={delay(480)}
              aria-hidden="true"
            />
            <img
              src={gradPic}
              alt="Me in my graduation photo"
              className="polaroid block h-auto w-full"
            />
          </div>
          <figcaption className="reveal text-right font-meta text-xs tracking-[0.14em] text-muted" style={delay(480)}>
            PHOTO · CLASS OF 2025
          </figcaption>
        </figure>
      </div>
    </section>
  )
}