'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { copy, type Language } from '@/lib/wedding-content'

type NavigationProps = {
  lang: Language
  setLang: (lang: Language) => void
}

export function Navigation({ lang, setLang }: NavigationProps) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const t = copy[lang]
  const links = [
    { href: '/', label: t.nav.home, active: pathname === '/' },
    { href: '/#celebrations', label: t.nav.celebrations, active: false },
    { href: '/yangon', label: t.traditional, active: pathname === '/yangon' },
    { href: '/mawlamyinekyun', label: lang === 'en' ? 'Mawlamyinegyun Wedding' : t.reception, active: pathname === '/mawlamyinekyun' },
  ]
  const closeMenu = () => setOpen(false)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target
      if (
        target instanceof Node &&
        !menuRef.current?.contains(target) &&
        !menuToggleRef.current?.contains(target)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open])

  return (
    <header className="absolute inset-x-0 top-0 z-40 px-5 py-5 text-white md:px-12 md:py-7">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between" aria-label={lang === 'my' ? 'ပင်မလမ်းညွှန်' : 'Main navigation'}>
        <Link href="/" aria-label="Lwin and Myo home" className="flex shrink-0 items-center gap-3" onClick={closeMenu}>
          <span className="font-serif text-3xl italic tracking-tight">L<span className="text-gold">&</span>M</span>
          <span className="hidden text-[9px] uppercase tracking-[.28em] sm:inline">A day to remember</span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.map((link) => (
            <Link key={link.href} aria-current={link.active ? 'page' : undefined} className={`nav-link text-xs ${link.active ? 'is-active text-gold' : ''}`} href={link.href}>{link.label}</Link>
          ))}
          <div className="flex items-center gap-1 border-l border-white/30 pl-5 text-xs">
            <button onClick={() => setLang('my')} aria-pressed={lang === 'my'} className={lang === 'my' ? 'font-semibold text-gold' : 'opacity-75'}>မြန်မာ</button>
            <span className="opacity-50">|</span>
            <button onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={lang === 'en' ? 'font-semibold text-gold' : 'opacity-75'}>English</button>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <div className="flex items-center gap-2 text-[11px]" role="group" aria-label={lang === 'my' ? 'ဘာသာစကားရွေးချယ်ရန်' : 'Choose language'}>
            <button type="button" onClick={() => setLang('my')} aria-pressed={lang === 'my'} className={lang === 'my' ? 'font-semibold text-gold' : 'text-white/80'}>မြန်မာ</button>
            <span aria-hidden="true" className="text-white/50">|</span>
            <button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={lang === 'en' ? 'font-semibold text-gold' : 'text-white/80'}>English</button>
          </div>
          <button ref={menuToggleRef} className="rounded-sm p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8d5ad]" onClick={() => setOpen(!open)} aria-label={open ? (lang === 'my' ? 'မီနူးပိတ်ရန်' : 'Close menu') : (lang === 'my' ? 'မီနူးဖွင့်ရန်' : 'Open menu')} aria-expanded={open} aria-controls="site-navigation-menu">
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div ref={menuRef} id="site-navigation-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute inset-x-4 top-[72px] flex flex-col gap-5 rounded-sm bg-[#faf7f1] p-6 text-[#3d312b] shadow-xl lg:hidden">
            {links.map((link) => (
              <Link key={link.href} onClick={closeMenu} aria-current={link.active ? 'page' : undefined} className={`text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a7946] ${link.active ? 'font-semibold text-[#9a7946]' : ''}`} href={link.href}>{link.label}</Link>
            ))}
            <div className="flex gap-3 border-t border-[#d9cbb6] pt-4 text-sm">
              <button onClick={() => setLang('my')} aria-pressed={lang === 'my'}>မြန်မာ</button>
              <span aria-hidden="true">|</span>
              <button onClick={() => setLang('en')} aria-pressed={lang === 'en'}>English</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
