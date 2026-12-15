import React from 'react'
import { profile } from '../data/profile.js'
import { SectionHeading } from './Icons.jsx'

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          label="03. Experience"
          title="Internship experience"
          sub="Practical exposure gained through offline and virtual cybersecurity internships."
        />

        <div className="space-y-6">
          {profile.internships.map((job, idx) => (
            <article key={idx} className="card p-6 sm:p-7 reveal">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-slate-100">{job.company}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-400/10 text-emerald-300 border border-emerald-400/20">
                      {job.type}
                    </span>
                  </div>
                  <p className="text-emerald-400/90 font-medium">{job.role}</p>
                </div>
                {job.duration && (
                  <p className="font-mono text-xs text-slate-400 whitespace-nowrap bg-[#0a0f1a] border border-[#1f2d42] px-3 py-1.5 rounded-md self-start">
                    {job.duration}
                  </p>
                )}
              </div>

              {job.highlights.length > 0 ? (
                <div>
                  <p className="text-sm text-slate-400 mb-3">Practical exposure:</p>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                    {job.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className="text-emerald-400 mt-0.5 flex-shrink-0">▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-sm text-slate-400 italic">
                  Virtual internship focused on cybersecurity learning and practice. Details available on request.
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
