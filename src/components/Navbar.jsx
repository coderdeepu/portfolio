import React, { useEffect, useState } from 'react'
import { Icon } from './Icons.jsx'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1))
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0f1a]/92 backdrop-blur-md border-b border-[#1f2d42]/80 shadow-lg shadow-black/10' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-6 h-16 flex items-center justify-between" aria-label="Primary">
        <a href="#home" onClick={(e) => go(e, '#home')} className="flex items-center gap-2 text-[#f1f5f9] font-bold tracking-tight">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 font-mono text-sm">&gt;_</span>
          <span>Deepesh<span className="text-emerald-400">.R</span></span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className={`nav-link ${active === l.href.slice(1) ? 'active' : ''}`}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={(e) => go(e, '#contact')} className="ml-2 inline-flex items-center px-4 py-2 text-sm font-semibold text-emerald-400 border border-emerald-400/40 rounded-lg hover:bg-emerald-400/10 transition-colors">
            Get in Touch
          </a>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:bg-white/5"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} className="w-6 h-6" />
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-[#1f2d42] bg-[#0a0f1a]/98 backdrop-blur-md">
          <div className="px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className={`py-2.5 text-sm font-medium ${active === l.href.slice(1) ? 'text-emerald-400' : 'text-slate-300'}`}
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={(e) => go(e, '#contact')} className="mt-2 inline-flex justify-center items-center px-4 py-2.5 text-sm font-semibold text-emerald-400 border border-emerald-400/40 rounded-lg">
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
