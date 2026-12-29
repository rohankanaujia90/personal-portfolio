import { useEffect, useState } from 'react'
import Section from './Section'
import savedProjects from '../../data/projects.json'

function ProjectCard({ project }) {
  const { title, description, tech, image, liveUrl, codeUrl } = project

  return (
    <li className="panel flex flex-col overflow-hidden transition-colors hover:border-accent">
      {image ? (
        <img src={image} alt={`${title} screenshot`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
      ) : (
        <div className="grid aspect-[16/10] place-items-center bg-[#1e1a2e] p-6 text-center text-2xl font-bold text-accent" aria-hidden="true">
          {tech.slice(0, 2).join(' + ')}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 leading-relaxed">{description}</p>
        <p className="mt-3 mb-5 text-sm text-accent">{tech.join(', ')}</p>
        <div className="mt-auto flex gap-5 font-medium">
          {liveUrl && <a href={liveUrl} aria-label={`${title}: live site`} className="text-white underline underline-offset-4 hover:text-accent">Live site</a>}
          {codeUrl && <a href={codeUrl} aria-label={`${title}: code`} className="text-white underline underline-offset-4 hover:text-accent">Code</a>}
        </div>
      </div>
    </li>
  )
}

export default function Projects() {
  // The saved list shows at once and stays if the database cannot be reached
  const [projects, setProjects] = useState(savedProjects)

  useEffect(() => {
    fetch('/api/projects')
      .then(res => (res.ok ? res.json() : Promise.reject(new Error(res.statusText))))
      .then(list => { if (list.length) setProjects(list) })
      .catch(err => console.warn('Showing saved projects:', err.message))
  }, [])

  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
      </ul>
    </Section>
  )
}
