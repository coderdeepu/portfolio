import React from 'react'
import { profile } from '../data/profile.js'
import { SectionHeading } from './Icons.jsx'

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          label="01. About"
          title="Getting to know me"
          sub="An honest look at who I am, what I'm learning, and where I'm headed."
        />

        <div className="grid md:grid-cols-5 gap-10 items-start">
          <div className="md:col-span-3 space-y-4 reveal">
            {profile.about.map((p, i) => (
              <p key={i} className="text-slate-300 leading-relaxed text-[0.98rem]">
                {p}
              </p>
            ))}
            <div className="pt-4">
              <p className="text-sm font-semibold text-slate-200 mb-3">Core interests:</p>
              <ul className="grid sm:grid-cols-2 gap-2">
                {profile.interests.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-emerald-400 mt-0.5">▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-2 reveal">
            <div className="card p-6">
              <div className="flex items-center gap-4 mb-5">
                <img
                  src={profile.avatar}
                  alt={`Portrait of ${profile.name}`}
                  className="w-14 h-14 rounded-xl object-cover border border-emerald-400/30 bg-[#0a0f1a]"
                  loading="lazy"
                />
                <div>
                  <p className="font-semibold text-slate-100">{profile.name}</p>
                  <p className="text-sm text-slate-400">Aspiring SOC Analyst</p>
                </div>
              </div>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-slate-500 font-mono text-xs uppercase tracking-wider mb-1">Education</dt>
                  <dd className="text-slate-200 leading-relaxed">{profile.education.degree}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 font-mono text-xs uppercase tracking-wider mb-1">College</dt>
                  <dd className="text-slate-200 leading-relaxed">{profile.education.college}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 font-mono text-xs uppercase tracking-wider mb-1">Location</dt>
                  <dd className="text-slate-200">{profile.location}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 font-mono text-xs uppercase tracking-wider mb-1">Focus</dt>
                  <dd className="text-emerald-300">SOC & Blue Team Security</dd>
                </div>
              </dl>
              <div className="mt-6 pt-5 border-t border-[#1f2d42]">
                <p className="text-xs text-slate-400 leading-relaxed">
                  <span className="text-emerald-400 font-medium">Note:</span> I'm an aspiring professional actively building practical skills through labs, internships, and projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
