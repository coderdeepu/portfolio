import React from 'react'
import { profile } from '../data/profile.js'
import { Icon, SectionHeading } from './Icons.jsx'

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 bg-[#0d1422] border-y border-[#162033] scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          label="02. Skills"
          title="Technical toolkit"
          sub="Technologies and tools I've been learning and using through coursework, labs, internships, and personal projects."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {profile.skillGroups.map((group) => (
            <div key={group.name} className="card p-6 reveal">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400">
                  <Icon name={group.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-slate-100">{group.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="reveal mt-8 text-sm text-slate-500 font-mono">
          // Continuously learning — this list grows as I build more hands-on experience.
        </p>
      </div>
    </section>
  )
}
