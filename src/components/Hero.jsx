import React from 'react'
import { profile } from '../data/profile.js'
import { Icon } from './Icons.jsx'

function HeroVisual() {
  // A deterministic "network nodes" decoration
  const nodes = [
    { x: '12%', y: '18%', d: '0s' },
    { x: '78%', y: '22%', d: '1.2s' },
    { x: '85%', y: '68%', d: '2.1s' },
    { x: '22%', y: '74%', d: '0.8s' },
    { x: '60%', y: '82%', d: '1.6s' },
    { x: '45%', y: '15%', d: '2.6s' },
    { x: '90%', y: '45%', d: '0.4s' },
    { x: '8%', y: '52%', d: '1.9s' },
  ]
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-grid opacity-70" />
      <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute top-1/2 -left-24 w-[22rem] h-[22rem] rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="hero-scanline" />
      {nodes.map((n, i) => (
        <span key={i} className="node" style={{ left: n.x, top: n.y, animationDelay: n.d }} />
      ))}
      {/* connecting lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.18]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lineG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <line x1="12%" y1="18%" x2="45%" y2="15%" stroke="url(#lineG)" strokeWidth="1" />
        <line x1="45%" y1="15%" x2="78%" y2="22%" stroke="url(#lineG)" strokeWidth="1" />
        <line x1="78%" y1="22%" x2="90%" y2="45%" stroke="url(#lineG)" strokeWidth="1" />
        <line x1="90%" y1="45%" x2="85%" y2="68%" stroke="url(#lineG)" strokeWidth="1" />
        <line x1="12%" y1="18%" x2="8%" y2="52%" stroke="url(#lineG)" strokeWidth="1" />
        <line x1="8%" y1="52%" x2="22%" y2="74%" stroke="url(#lineG)" strokeWidth="1" />
        <line x1="22%" y1="74%" x2="60%" y2="82%" stroke="url(#lineG)" strokeWidth="1" />
        <line x1="60%" y1="82%" x2="85%" y2="68%" stroke="url(#lineG)" strokeWidth="1" />
        <line x1="45%" y1="15%" x2="22%" y2="74%" stroke="url(#lineG)" strokeWidth="0.6" />
      </svg>
    </div>
  )
}

export default function Hero() {
  const scrollTo = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
      <HeroVisual />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 font-mono text-xs tracking-wide mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open to cybersecurity internships & entry-level roles
          </div>

          <div className="flex items-center gap-5 mb-5">
            <img
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-emerald-400/30 shadow-lg shadow-emerald-950/30"
            />
            <div>
              <p className="font-mono text-emerald-400/90 text-sm sm:text-base mb-1">Hi, my name is</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-50 leading-[1.1]">
                {profile.name}.
              </h1>
            </div>
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-400 leading-[1.2]">
            I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">defensive security</span> skills.
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed">
            {profile.shortTitle}. {profile.tagline} Currently pursuing {profile.education.degree.split('(')[0].trim()} at {profile.education.college.split(',')[0]}.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" onClick={(e) => scrollTo(e, '#projects')} className="btn-primary">
              View Projects
              <Icon name="arrow" className="w-4 h-4" />
            </a>
            <a href="./resume.pdf" className="btn-outline" aria-label="Download resume (add resume.pdf to the public folder)">
              <Icon name="download" className="w-4 h-4" />
              Download Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors"
              aria-label="GitHub profile"
            >
              <Icon name="github" className="w-5 h-5" />
              <span className="text-sm font-medium">GitHub</span>
            </a>
            <span className="w-1 h-1 rounded-full bg-slate-600" aria-hidden="true" />
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors"
              aria-label="LinkedIn profile"
            >
              <Icon name="linkedin" className="w-5 h-5" />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
          </div>
        </div>

        {/* side stat card (desktop) */}
        <div className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 w-72">
          <div className="card p-6 glow-accent">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs text-emerald-300 tracking-wide">SOC_FOCUS</span>
            </div>
            <div className="space-y-3 font-mono text-xs">
              {['Threat Detection', 'Log Analysis', 'Incident Response', 'Network Monitoring', 'Vulnerability Assessment'].map((item) => (
                <div key={item} className="flex items-center gap-3 text-slate-300">
                  <span className="text-emerald-400">▹</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-[#1f2d42] flex items-center justify-between text-xs">
              <span className="text-slate-400">Status</span>
              <span className="text-emerald-400 font-medium">Actively learning</span>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        onClick={(e) => scrollTo(e, '#about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 hover:text-emerald-400 transition-colors hidden sm:flex flex-col items-center gap-2"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>
      </a>
    </section>
  )
}
