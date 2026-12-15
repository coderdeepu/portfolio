import React from 'react'
import { profile } from '../data/profile.js'
import { Icon, SectionHeading } from './Icons.jsx'

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          label="07. Contact"
          title="Let's connect"
          sub="I'm open to cybersecurity internships, entry-level SOC opportunities, and learning collaborations. Feel free to reach out."
          align="center"
        />

        <div className="max-w-3xl mx-auto reveal">
          <div className="card p-8 sm:p-10 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 mb-5">
              <Icon name="mail" className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-100 mb-2">Get in touch</h3>
            <p className="text-slate-300 leading-relaxed max-w-xl mx-auto mb-8">
              Whether you have an opportunity, a question, or just want to connect about cybersecurity and Blue Team work — my inbox and DMs are open.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto justify-center"
              >
                <Icon name="linkedin" className="w-4 h-4" />
                Connect on LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full sm:w-auto justify-center"
              >
                <Icon name="github" className="w-4 h-4" />
                View GitHub
              </a>
            </div>

            <div className="pt-6 border-t border-[#1f2d42] flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Icon name="location" className="w-4 h-4 text-emerald-400" />
                {profile.location}
              </span>
              {profile.email ? (
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors">
                  <Icon name="mail" className="w-4 h-4 text-emerald-400" />
                  {profile.email}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Icon name="mail" className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-500">Email: add in <code className="font-mono text-slate-400">src/data/profile.js</code></span>
                </span>
              )}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500 font-mono">
            Tip: add your email and resume PDF in <span className="text-slate-400">src/data/profile.js</span> and <span className="text-slate-400">public/resume.pdf</span>.
          </p>
        </div>
      </div>
    </section>
  )
}
