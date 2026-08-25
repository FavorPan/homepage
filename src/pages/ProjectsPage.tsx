import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import WordsPullUp from '../components/animation/WordsPullUp'
import projectsData from '../data/projects.json'

// Eagerly import all project images so they can be resolved by filename
// from the data file at build time.
const projectImages = import.meta.glob<{ default: string }>(
  '../../assets/images/*.png',
  { eager: true },
)

function resolveImage(filename?: string): string | undefined {
  if (!filename) return undefined
  return projectImages[`../../assets/images/${filename}`]?.default
}

// Primary link button label: GitHub repos keep their label, deployed sites
// show as a generic call-to-action.
function linkLabel(url: string): string {
  return /github\.com/.test(url) ? 'GitHub' : 'Visit Site'
}

export default function ProjectsPage() {
  const featuredProjects = projectsData.filter(p => p.featured)
  const otherProjects = projectsData.filter(p => !p.featured)

  return (
    <div className="bg-black min-h-screen">
      {/* Header */}
      <section className="pt-40 md:pt-52 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-primary text-[10px] sm:text-xs tracking-widest uppercase mb-6">
            Work
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-[-0.04em] mb-6" style={{ color: '#E1E0CC' }}>
            <WordsPullUp text="Projects" />
          </h1>
          <p className="text-primary/70 text-base md:text-lg max-w-2xl leading-relaxed">
            Open source projects and experiments at the intersection of AI agents and practical tooling.
          </p>
        </div>
      </section>

      {/* Featured projects */}
      <section className="px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col gap-6">
            {featuredProjects.map(project => {
              const image = resolveImage(project.image)
              return (
                <div key={project.id} className="bg-[#212121] rounded-3xl overflow-hidden">
                  {image && (
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={image}
                        alt={project.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-8 md:p-12">
                    <h2 className="text-2xl md:text-3xl mb-4 tracking-tight" style={{ color: '#E1E0CC' }}>
                      {project.name}
                    </h2>
                    <p className="text-gray-400 text-base leading-relaxed mb-6">
                      {project.description.zh}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-gray-500 text-xs tracking-wide">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-black rounded-full px-6 py-3 text-sm font-medium no-underline inline-flex items-center gap-2"
                      >
                        {linkLabel(project.url)} <ArrowUpRight size={16} />
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#2a2a2a] text-[#E1E0CC]/70 rounded-full px-6 py-3 text-sm font-medium no-underline inline-flex items-center gap-2"
                        >
                          Live Demo <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Other projects */}
      <section className="px-6 pb-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProjects.map(project => (
              <div key={project.id} className="bg-[#212121] rounded-3xl p-8 h-full flex flex-col">
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl mb-3 tracking-tight" style={{ color: '#E1E0CC' }}>
                    {project.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {project.description.zh}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-gray-500 text-xs tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2a2a2a] rounded-full px-5 py-2.5 text-[#E1E0CC] text-sm font-medium no-underline inline-flex items-center gap-2 w-fit"
                >
                  {linkLabel(project.url)} <ArrowUpRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
