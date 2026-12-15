import React from 'react'
import { profile } from '../data/profile.js'
import { Icon, SectionHeading } from './Icons.jsx'

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          label="05. Certifications"
          title="Certifications & learning"
          sub="Credentials and coursework that support my cybersecurity foundation."
        />

        <div className="grid md:grid-cols-3 gap-5">
          {profile.certifications.map((cert) => {
            const inProgress = cert.status.toLowerCase().includes('learning') || cert.status.toLowerCase().includes('progress')
            return (
              <article key={cert.name} className="card p-6 reveal flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <Icon name="shield" className="w-5 h-5" />
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                    inProgress
                      ? 'bg-amber-400/10 text-amber-300 border-amber-400/20'
                      : 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20'
                  }`}>
                    {cert.status}
                  </span>
                </div>
                <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">{cert.issuer}</p>
                <h3 className="text-base font-semibold text-slate-100 leading-snug mb-4 flex-grow">{cert.name}</h3>
                <div className="pt-4 border-t border-[#1f2d42]">
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 font-medium"
                    >
                      Verify credential
                      <Icon name="external" className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-sm text-slate-500">Verification link can be added here</span>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <div className="reveal mt-8 card p-5 flex items-start gap-4">
          <div className="w-9 h-9 rounded-md bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5">
            <Icon name="check" className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm text-slate-200 font-medium">More certifications to come</p>
            <p className="text-sm text-slate-400 mt-1">I'm actively building my credentials. This section is set up so new certifications and verification links can be added easily.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
