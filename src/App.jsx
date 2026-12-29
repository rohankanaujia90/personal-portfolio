import { Component, Suspense, lazy } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Section from './components/Section'
import { certificates, education, skills } from './profile'

const Background = lazy(() => import('./components/Background'))
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// The page still works on devices that cannot draw the 3D background
class Optional extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export default function App() {
  return (
    <>
      {!reducedMotion && (
        <Optional>
          <Suspense fallback={null}><Background /></Suspense>
        </Optional>
      )}
      <Header />
      <main>
        <Hero />
        <Projects />

        <Section id="about" title="About me">
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed">
            <p>
              I am a full stack developer and a B.Tech Computer Science student. It started with a simple curiosity
              about how the web works, and grew into building complete applications: the database, the server and the interface.
            </p>
            <p>
              My recent projects include web apps with the MERN stack and FastAPI, a Flutter app built with a hackathon team,
              and data analysis with Python and SQL.
            </p>
            <p>When I am not writing code, I explore new web technologies and work on my UI/UX design skills.</p>
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="panel divide-y divide-line">
            {skills.map(([group, names]) => (
              <div key={group} className="grid gap-2 p-5 md:grid-cols-[14rem_1fr]">
                <dt className="font-semibold text-white">{group}</dt>
                <dd className="leading-relaxed">{names.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <ul className="grid gap-6 md:grid-cols-2">
            {education.map(item => (
              <li key={item.title} className="panel p-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-1 text-accent">{item.place}, {item.period}</p>
                <p className="mt-3 leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-12 mb-4 text-xl font-semibold">Certificates</h3>
          <ul className="panel divide-y divide-line">
            {certificates.map(item => (
              <li key={item.title} className="flex flex-wrap justify-between gap-x-6 gap-y-1 p-4">
                <span className="text-white">{item.title}</span>
                <span>{item.issuer}, {item.date}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm">Built by Rohan Kanaujia with MongoDB, Express, React and Node.js.</footer>
    </>
  )
}
