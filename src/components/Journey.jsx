import React from 'react'
import { profile } from '../data/profile.js'
import { SectionHeading } from './Icons.jsx'

export default function Journey() {
  return (
    <section id="journey" className="py-20 sm:py-24 bg-[#0d1422] border-y border-[#162033] scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          label="06. Learning Journey"
          title="How I'm growing"
          sub="A snapshot of the path I'm taking toward a career in SOC and Blue Team security."
        />

        <div className="relative max-w-3xl">
          <div className="timeline-line" aria-hidden="true" />
          <div className="space-y-8">
            {profile.learningJourney.map((step, i) => (
              <div key={i} className="relative pl-12 reveal">
                <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-[#0a0f1a] border-2 border-emerald-400/60 flex items-center justify-center text-emerald-400 font-mono text-sm font-semibold">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="card p-5">
                  <h3 className="font-semibold text-slate-100 mb-1.5">{step.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="reveal mt-10 text-sm text-slate-400 max-w-3xl">
          <span className="text-emerald-400 font-mono">&gt;</span> This journey is ongoing. I'm focused on building real, defensible skills — one lab, one project, and one concept at a time.
        </p>
      </div>
    </section>
  )
}
