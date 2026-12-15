import React from 'react'
import { profile } from '../data/profile.js'
import { Icon, SectionHeading } from './Icons.jsx'

function ProjectVisual({ project }) {
  const icons = {
    lan: (
      <svg viewBox="0 0 120 120" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gLan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={project.accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0a0f1a" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <rect x="10" y="10" width="100" height="100" rx="14" fill="url(#gLan)" fillOpacity="0.08" stroke={project.accent} strokeOpacity="0.25" />
        <circle cx="60" cy="38" r="8" fill="none" stroke={project.accent} strokeWidth="1.5" />
        <circle cx="30" cy="82" r="7" fill="none" stroke={project.accent} strokeWidth="1.5" />
        <circle cx="60" cy="82" r="7" fill="none" stroke={project.accent} strokeWidth="1.5" />
        <circle cx="90" cy="82" r="7" fill="none" stroke={project.accent} strokeWidth="1.5" />
        <line x1="60" y1="46" x2="60" y2="75" stroke={project.accent} strokeWidth="1.2" strokeOpacity="0.7" />
        <line x1="55" y1="44" x2="35" y2="76" stroke={project.accent} strokeWidth="1.2" strokeOpacity="0.7" />
        <line x1="65" y1="44" x2="85" y2="76" stroke={project.accent} strokeWidth="1.2" strokeOpacity="0.7" />
        <circle cx="60" cy="38" r="2.5" fill={project.accent} />
        <circle cx="30" cy="82" r="2" fill={project.accent} fillOpacity="0.8" />
        <circle cx="60" cy="82" r="2" fill={project.accent} fillOpacity="0.8" />
        <circle cx="90" cy="82" r="2" fill={project.accent} fillOpacity="0.8" />
      </svg>
    ),
    net: (
      <svg viewBox="0 0 120 120" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="100" height="100" rx="14" fill={project.accent} fillOpacity="0.06" stroke={project.accent} strokeOpacity="0.25" />
        <circle cx="60" cy="60" r="28" fill="none" stroke={project.accent} strokeWidth="1.2" strokeOpacity="0.5" />
        <circle cx="60" cy="60" r="16" fill="none" stroke={project.accent} strokeWidth="1.2" strokeOpacity="0.7" />
        <circle cx="60" cy="60" r="4" fill={project.accent} />
        <path d="M60 32 L60 20 M60 88 L60 100 M32 60 L20 60 M88 60 L100 60" stroke={project.accent} strokeWidth="1.2" strokeOpacity="0.6" />
        <path d="M40 40 L32 32 M80 40 L88 32 M40 80 L32 88 M80 80 L88 88" stroke={project.accent} strokeWidth="1.2" strokeOpacity="0.4" />
        <circle cx="60" cy="20" r="2" fill={project.accent} />
        <circle cx="100" cy="60" r="2" fill={project.accent} />
        <circle cx="32" cy="88" r="2" fill={project.accent} />
      </svg>
    ),
    soc: (
      <svg viewBox="0 0 120 120" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="100" height="100" rx="14" fill={project.accent} fillOpacity="0.06" stroke={project.accent} strokeOpacity="0.25" />
        <path d="M60 28 L86 38 V60 C86 76 74 88 60 94 C46 88 34 76 34 60 V38 Z" fill="none" stroke={project.accent} strokeWidth="1.5" />
        <path d="M60 42 L74 48 V60 C74 70 67 78 60 82 C53 78 46 70 46 60 V48 Z" fill={project.accent} fillOpacity="0.1" stroke={project.accent} strokeWidth="1" strokeOpacity="0.7" />
        <path d="M52 60 L58 66 L70 52" fill="none" stroke={project.accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    key: (
      <svg viewBox="0 0 120 120" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="100" height="100" rx="14" fill={project.accent} fillOpacity="0.06" stroke={project.accent} strokeOpacity="0.25" />
        <rect x="30" y="52" width="60" height="38" rx="5" fill="none" stroke={project.accent} strokeWidth="1.5" />
        <path d="M45 52 V42 C45 32 52 26 60 26 C68 26 75 32 75 42 V52" fill="none" stroke={project.accent} strokeWidth="1.5" />
        <circle cx="60" cy="70" r="4" fill={project.accent} />
        <line x1="60" y1="74" x2="60" y2="82" stroke={project.accent} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M38 95 L45 85 L52 92 L60 80 L68 90 L75 84 L82 95" fill="none" stroke={project.accent} strokeWidth="1.2" strokeOpacity="0.6" strokeLinecap="round" />
      </svg>
    ),
  }
  return (
    <div className="w-full h-40 rounded-lg bg-[#0a101c] border border-[#1a2740] flex items-center justify-center p-5 mb-5 overflow-hidden">
      <div className="w-28 h-28">{icons[project.icon]}</div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-24 bg-[#0d1422] border-y border-[#162033] scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          label="04. Projects"
          title="Things I've built"
          sub="Hands-on projects that reflect my interest in network security, monitoring, and defensive security tooling."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {profile.projects.map((project) => (
            <article key={project.title} className="card p-6 flex flex-col reveal">
              <ProjectVisual project={project} />
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-xl font-bold text-slate-100">{project.title}</h3>
                <span className="w-2.5 h-2.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: project.accent, boxShadow: `0 0 12px ${project.accent}55` }} />
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.technologies.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <div className="flex items-center gap-4 pt-4 border-t border-[#1f2d42]">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-emerald-400 transition-colors"
                  >
                    <Icon name="github" className="w-4 h-4" />
                    View Repository
                    <Icon name="external" className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm text-slate-500">
                    <Icon name="github" className="w-4 h-4" />
                    Repository link coming soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="reveal mt-8 text-sm text-slate-500">
          More projects and write-ups will be added as I continue building. See my{' '}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline underline-offset-4">
            GitHub profile
          </a>{' '}for the latest.
        </p>
      </div>
    </section>
  )
}
