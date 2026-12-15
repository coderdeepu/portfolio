import React from 'react'
import { profile } from '../data/profile.js'
import { Icon } from './Icons.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-[#162033] bg-[#080c15]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 font-mono text-sm">&gt;_</span>
            <div>
              <p className="font-semibold text-slate-100">{profile.name}</p>
              <p className="text-xs text-slate-500">Aspiring SOC Analyst & Blue Team Security</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-slate-400 hover:text-emerald-400 transition-colors">
              <Icon name="github" className="w-5 h-5" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-slate-400 hover:text-emerald-400 transition-colors">
              <Icon name="linkedin" className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#162033] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>&copy; {year} {profile.name}. Built with care.</p>
          <p className="font-mono text-slate-600">
            <span className="text-emerald-500/70">&lt;</span> built for defense <span className="text-emerald-500/70">/&gt;</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
