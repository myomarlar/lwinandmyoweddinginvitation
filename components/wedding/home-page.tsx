'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Dialog } from '@base-ui/react/dialog'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, MapPin, Pause, Play, Snowflake, X } from 'lucide-react'
import { copy, type Language } from '@/lib/wedding-content'
import { Navigation } from '@/components/wedding/navigation'
import { BackgroundMusic } from '@/components/wedding/background-music'
import { WishesBox } from '@/components/wedding/wishes-box'
import type { WeddingWish } from '@/lib/wedding-wishes-types'

const heroImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ZxFwF8jJFzq7DXhs9DUosP887ro4jX.png'

type GalleryImage = { src: string; alt: string }

function wrapGalleryIndex(index: number, length: number) {
  return length > 0 ? ((index % length) + length) % length : 0
}

function Countdown({ lang }: { lang: Language }) {
  const [now, setNow] = useState(0)
  useEffect(() => { setNow(Date.now()); const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer) }, [])
  const t = copy[lang]
  const eventDates = [new Date('2027-02-11T09:00:00+06:30'), new Date('2027-02-25T17:00:00+06:30')]
  return <section className="bg-[#3d1c24] px-6 py-20 text-[#faf7f1] md:py-24"><div className="mx-auto max-w-5xl text-center"><p className="eyebrow text-[#e8d5ad]">{t.countdown}</p><h2 className="mt-4 font-serif text-3xl leading-relaxed italic md:text-4xl">The days until forever</h2><div className="mt-12 grid gap-10 md:grid-cols-2">{eventDates.map((date, index) => { const diff = now === 0 ? 0 : Math.max(0, date.getTime() - now); const values = [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60]; return <div key={index} className="border-t border-[#e8d5ad]/30 pt-6"><p className="mb-6 text-xs uppercase tracking-[.24em] text-[#e8d5ad]">{index === 0 ? t.traditional : t.reception}</p><div className="flex justify-center gap-5 sm:gap-9">{values.map((value, i) => <div key={i}><span className="font-serif text-3xl sm:text-4xl">{String(value).padStart(2, '0')}</span><span className="mt-2 block text-[9px] uppercase tracking-[.16em] text-white/60">{[t.days, t.hours, t.minutes, t.seconds][i]}</span></div>)}</div></div> })}</div></div></section>
}

function GalleryImageViewer({ image, onClose, onPrevious, onNext }: { image: GalleryImage | null; onClose: () => void; onPrevious: () => void; onNext: () => void }) {
  const pointerStart = useRef<{ x: number; y: number } | null>(null)

  return (
    <Dialog.Root
      open={image !== null}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-[#211718]" />
        <Dialog.Popup
          className="fixed inset-0 z-50 m-auto flex h-dvh w-screen max-w-none touch-pan-y items-center justify-center border-0 bg-transparent p-0 outline-none"
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault()
              onPrevious()
            }
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              onNext()
            }
          }}
          onPointerDown={(event) => {
            if (event.button !== 0 || (event.target instanceof Element && event.target.closest('button'))) return
            pointerStart.current = { x: event.clientX, y: event.clientY }
          }}
          onPointerUp={(event) => {
            const start = pointerStart.current
            pointerStart.current = null
            if (!start) return
            const deltaX = event.clientX - start.x
            const deltaY = event.clientY - start.y
            if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return
            if (deltaX > 0) onPrevious()
            else onNext()
          }}
          onPointerCancel={() => { pointerStart.current = null }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <Dialog.Title className="sr-only">
            {image ? `Expanded wedding photo: ${image.alt}` : 'Expanded wedding photo'}
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            Use the arrow keys or the previous and next buttons to browse the photos.
          </Dialog.Description>
          {image && (
            <div className="relative h-full w-full">
              <Image src={image.src} alt={image.alt} fill sizes="92vw" className="object-contain" priority />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={onPrevious}
                className="absolute left-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#3d1c24]/90 text-[#faf7f1] shadow-lg transition hover:bg-[#e8d5ad] hover:text-[#3d1c24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946]"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={onNext}
                className="absolute right-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#3d1c24]/90 text-[#faf7f1] shadow-lg transition hover:bg-[#e8d5ad] hover:text-[#3d1c24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946]"
              >
                <ChevronRight size={22} />
              </button>
              <Dialog.Close
                type="button"
                aria-label="Close image viewer"
                className="absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-full border border-white/60 bg-[#3d1c24]/90 text-[#faf7f1] shadow-lg transition hover:bg-[#e8d5ad] hover:text-[#3d1c24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946]"
              >
                <X size={20} />
              </Dialog.Close>
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function HomePage({ initialWishes, galleryImages = [] }: { initialWishes: WeddingWish[]; galleryImages?: GalleryImage[] }) {
  const homeGalleryImages = Array.isArray(galleryImages)
    ? galleryImages.filter((image): image is GalleryImage => Boolean(image?.src && image?.alt))
    : []
  const galleryLength = homeGalleryImages.length
  const prefersReducedMotion = useReducedMotion()
  const [lang, setLang] = useState<Language>('en')
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null)
  const galleryImageTriggerRef = useRef<HTMLButtonElement | null>(null)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isGalleryVisible, setIsGalleryVisible] = useState(false)
  const galleryCarouselRef = useRef<HTMLDivElement>(null)
  const galleryPointerStart = useRef<{ x: number; y: number } | null>(null)
  const galleryDidSwipe = useRef(false)
  const t = copy[lang]
  const selectedImage = selectedImageIndex === null ? null : homeGalleryImages[selectedImageIndex] ?? null

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setIsAutoPlaying(false)
  }, [])

  useEffect(() => {
    const carousel = galleryCarouselRef.current
    if (!carousel) return
    const observer = new IntersectionObserver(([entry]) => setIsGalleryVisible(Boolean(entry?.isIntersecting)), { threshold: 0.2 })
    observer.observe(carousel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (galleryLength === 0 || !isAutoPlaying || !isGalleryVisible || selectedImageIndex !== null) return
    const timer = window.setInterval(() => {
      setGalleryIndex((current) => wrapGalleryIndex(current + 1, galleryLength))
    }, 2000)
    return () => window.clearInterval(timer)
  }, [galleryLength, isAutoPlaying, isGalleryVisible, selectedImageIndex])

  const navigateGallery = (direction: -1 | 1) => {
    if (galleryLength === 0) return
    setGalleryIndex((current) => wrapGalleryIndex(current + direction, galleryLength))
  }
  const navigatePhoto = (direction: -1 | 1) => {
    if (selectedImageIndex === null || galleryLength === 0) return
    const nextIndex = wrapGalleryIndex(selectedImageIndex + direction, galleryLength)
    setSelectedImageIndex(nextIndex)
    setGalleryIndex(nextIndex)
  }
  const closePhotoViewer = () => {
    setSelectedImageIndex(null)
    window.requestAnimationFrame(() => galleryImageTriggerRef.current?.focus())
  }
  return <main className="min-h-screen bg-[#faf7f1] text-[#443832]"><div className="snow-crystal-rain" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <span key={index} style={{ '--flake-x': `${(index * 37 + 8) % 100}%`, '--flake-y': `${(index * 53 + 9) % 84}%`, '--flake-size': `${14 + (index % 4) * 3}px`, '--flake-duration': `${9 + (index % 7) * 1.4}s`, '--flake-delay': `${(index % 9) * -1.7}s` } as React.CSSProperties}><Snowflake className="h-full w-full" strokeWidth={1.25} /></span>)}</div><Navigation lang={lang} setLang={setLang} /><BackgroundMusic lang={lang} />
    <section className="hero relative flex min-h-[100svh] items-center justify-center overflow-hidden text-center text-white md:min-h-[820px] md:justify-center md:text-center" style={{ backgroundImage: 'linear-gradient(90deg,rgba(25,20,20,.48),rgba(25,20,20,.14),rgba(25,20,20,.38)), url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-sNLtOnwcGWR7I2CmghTs8gxSHyQCyR.png)' }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} className="relative z-10 mx-auto mt-0 flex max-w-4xl flex-col items-center px-6 pt-16 max-[360px]:-mt-6 md:mx-auto md:max-w-2xl md:items-center md:text-center"><p className="eyebrow text-[#e8d5ad]">{t.heroEyebrow}</p><span className="my-6 h-px w-14 bg-[#e8d5ad]" /><h1 className={`whitespace-nowrap leading-relaxed tracking-[-.035em] ${lang === 'my' ? 'font-myanmar text-[clamp(18px,6.7vw,48px)]' : 'font-serif italic text-[clamp(18px,6.7vw,48px)]'}`}>{lang === 'my' ? <>{t.coupleFirstName} <span className="text-[#fff7e6]">{t.coupleJoiner}</span> {t.coupleSecondName}</> : <>{t.coupleFirstName}&nbsp;{t.coupleJoiner}&nbsp;{t.coupleSecondName}</>}</h1><p className="mt-6 font-myanmar text-lg sm:text-2xl">{t.heroLine}</p><p className="mt-3 max-w-lg text-sm leading-7 text-white/85 md:text-base">{t.heroSub}</p><p className="mt-8 text-[10px] tracking-[.32em] text-[#e8d5ad]">{t.date}</p><a href="#celebrations" className="mt-9 inline-flex items-center gap-3 border border-white/60 px-7 py-3 text-[10px] uppercase tracking-[.2em] transition hover:border-[#e8d5ad] hover:bg-[#e8d5ad] hover:text-[#3d1c24]">{t.explore}<ArrowRight size={15} /></a></motion.div>
      <a href="#celebrations" aria-label="Scroll to celebrations" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/80"><ArrowDown size={18} /></a>
    </section>
    <section id="celebrations" className="px-5 py-20 md:px-10 md:py-28"><div className="mx-auto max-w-7xl"><div className="mx-auto mb-12 max-w-2xl text-center"><p className="eyebrow text-[#9a7946]">TWO DAYS, ONE LOVE</p><h2 className="mt-4 font-serif text-3xl leading-relaxed italic md:text-4xl">{t.celebrations}</h2><p className="mt-4 text-sm leading-7 text-[#81746a]">{t.celebrationsSub}</p></div><div className="grid gap-6 lg:grid-cols-2">
      <Link href="/yangon" aria-label={`${t.viewInvite}: ${lang === 'en' ? 'Yangon Wedding Ceremony' : t.traditional}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a7946]"><article className="event-card group relative min-h-[520px] overflow-hidden bg-[#3d1c24] text-white"><Image src={heroImage} alt="Bride and groom in traditional white wedding attire holding a bouquet against a blue background" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[center_48%] max-md:scale-[1.5] transition duration-700 md:group-hover:scale-[1.04]" /><div className="absolute inset-0 bg-gradient-to-t from-[#271319]/90 via-[#271319]/15 to-transparent"/><div className="absolute inset-x-0 bottom-0 p-7 md:p-10"><h3 className="mt-0 font-myanmar text-2xl leading-relaxed md:text-3xl">{lang === 'en' ? 'Yangon Wedding Ceremony' : t.traditional}</h3><p className="mt-4 flex items-center gap-2 text-xs text-white/80"><MapPin size={14}/>{t.locationYangon}</p><p className="mt-2 text-[10px] tracking-[.12em] text-[#e8d5ad]">{t.detailsDate}</p><span className="mt-6 inline-flex items-center gap-3 border border-white/60 px-5 py-3 text-[10px] uppercase tracking-[.16em] transition hover:bg-white hover:text-[#3d1c24]">{t.viewInvite}<ArrowRight size={14}/></span></div></article></Link>
      <Link href="/mawlamyinekyun" aria-label={`${t.viewInvite}: ${t.reception}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a7946]"><article className="event-card group relative min-h-[520px] overflow-hidden bg-[#b9a78f] text-white"><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-aLZdIF5Gv69bxYUxzmMp74Fo7sKeve.png" alt="Couple in wedding attire beneath a glowing veil among trees at night" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.04]"/><div className="absolute inset-0 bg-gradient-to-t from-[#342d27]/85 via-[#342d27]/10 to-transparent"/><div className="absolute inset-x-0 bottom-0 p-7 md:p-10"><h3 className="mt-0 font-myanmar text-2xl leading-relaxed md:text-3xl">{t.reception}</h3><p className="mt-4 flex items-center gap-2 text-xs text-white/85"><MapPin size={14}/>{t.locationReception}</p><p className="mt-2 text-[10px] tracking-[.12em] text-[#e8d5ad]">{t.receptionDate}</p><span className="mt-6 inline-flex items-center gap-3 border border-white/70 px-5 py-3 text-[10px] uppercase tracking-[.16em] transition hover:bg-white hover:text-[#443832]">{t.viewInvite}<ArrowRight size={14}/></span></div></article></Link>
      </div></div></section>
    <Countdown lang={lang}/>
    <section id="story" className="px-5 py-20 md:px-10 md:py-28"><div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[.9fr_1fr] md:gap-20"><div className="relative mx-auto w-full max-w-md"><Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LXmkwVUJ3SRilvpP7ko6APoNmiYeKc.png" alt="Lwin Moe Htun and Myo MarLar holding hands in white traditional wedding attire against a blue background" width={800} height={980} className="aspect-[4/5] object-cover"/><span className="pointer-events-none absolute -bottom-3 -left-3 -right-3 -top-3 border border-[#c7ad7d]/60"/></div><div><h2 className="mt-5 font-serif text-2xl leading-relaxed italic md:text-2xl">{t.storyTitle}</h2><span className="my-7 block h-px w-16 bg-[#b89b67]"/><p className="text-sm leading-8 text-[#75685f] md:text-base">{t.storyText}</p><p className={`mt-8 whitespace-nowrap text-[clamp(14px,5vw,24px)] text-[#8f6e3d] ${lang === 'my' ? 'font-myanmar' : 'font-serif italic'}`}>{t.coupleFirstName} {t.coupleJoiner} {t.coupleSecondName}</p></div></div></section>
    <section id="gallery" className="bg-[#f6f4f8] px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className={`mb-6 text-balance text-center text-2xl font-semibold leading-relaxed text-[#443832] md:mb-8 md:text-3xl ${lang === 'my' ? 'font-myanmar' : 'font-sans'}`}>{t.gallery}</h2>
        <div
          ref={galleryCarouselRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Wedding photo carousel"
          tabIndex={0}
          className="relative mx-auto h-[310px] w-full max-w-[760px] touch-pan-y overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[#9a7946] sm:h-[350px] md:h-[390px]"
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') { event.preventDefault(); navigateGallery(-1) }
            if (event.key === 'ArrowRight') { event.preventDefault(); navigateGallery(1) }
          }}
          onPointerDown={(event) => {
            galleryPointerStart.current = null
            if ((event.pointerType === 'mouse' && event.button !== 0) || (event.target instanceof Element && event.target.closest('[data-gallery-control]'))) return
            galleryPointerStart.current = { x: event.clientX, y: event.clientY }
            galleryDidSwipe.current = false
          }}
          onPointerUp={(event) => {
            const start = galleryPointerStart.current
            galleryPointerStart.current = null
            if (!start) return
            const deltaX = event.clientX - start.x
            const deltaY = event.clientY - start.y
            if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return
            galleryDidSwipe.current = true
            navigateGallery(deltaX > 0 ? -1 : 1)
          }}
          onPointerCancel={() => { galleryPointerStart.current = null; galleryDidSwipe.current = false }}
        >
          {galleryLength > 0 ? [-2, -1, 0, 1, 2].map((offset) => {
            const imageIndex = wrapGalleryIndex(galleryIndex + offset, galleryLength)
            const image = homeGalleryImages[imageIndex]
            const distance = Math.abs(offset)
            const scale = distance === 0 ? 1 : distance === 1 ? 0.9 : 0.78
            const getLeft = (step: number) => offset < 0
              ? `calc(50% - ${Math.abs(offset) * step}%)`
              : `calc(50% + ${offset * step}%)`
            const mobileLeft = getLeft(25)
            const desktopLeft = getLeft(16.5)

            return (
              <button
                key={`${offset}-${imageIndex}`}
                type="button"
                aria-label={`View larger: ${image.alt}`}
                onClick={(event) => {
                  if (galleryDidSwipe.current) {
                    galleryDidSwipe.current = false
                    event.preventDefault()
                    return
                  }
                  galleryImageTriggerRef.current = event.currentTarget
                  setGalleryIndex(imageIndex)
                  setSelectedImageIndex(imageIndex)
                }}
                className="home-gallery-card absolute top-1/2 block w-[min(54vw,210px)] overflow-hidden rounded-2xl border border-white/80 bg-white p-0 shadow-[0_18px_45px_rgba(33,24,31,.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a7946]"
                style={{
                  '--gallery-left-mobile': mobileLeft,
                  '--gallery-left-desktop': desktopLeft,
                  zIndex: 5 - distance,
                  opacity: distance === 0 ? 1 : distance === 1 ? 0.88 : 0.58,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                  transition: prefersReducedMotion ? 'none' : 'left 650ms cubic-bezier(.2,.7,.2,1), transform 650ms cubic-bezier(.2,.7,.2,1), opacity 650ms ease',
                } as React.CSSProperties}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={840}
                  height={1120}
                  sizes="(max-width: 640px) 54vw, 210px"
                  className="block aspect-[3/4] w-full object-cover"
                />
              </button>
            )
          }) : (
            <p className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center text-sm leading-6 text-[#75685f]">
              Wedding photos will appear here soon.
            </p>
          )}
        </div>
        {galleryLength > 0 && (
          <>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button type="button" data-gallery-control aria-label="Previous gallery photo" onClick={() => navigateGallery(-1)} className="flex size-10 items-center justify-center rounded-full border border-[#443832]/45 bg-[#f6f4f8] text-[#443832] transition-colors hover:bg-[#3d1c24] hover:text-[#faf7f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946]"><ChevronLeft size={18}/></button>
              <button type="button" data-gallery-control aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'} aria-pressed={isAutoPlaying} onClick={() => setIsAutoPlaying((playing) => !playing)} className="flex size-9 items-center justify-center rounded-full border border-[#443832]/30 bg-[#f6f4f8] text-[#443832] transition-colors hover:bg-[#3d1c24] hover:text-[#faf7f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946]">{isAutoPlaying ? <Pause size={14}/> : <Play size={14}/>}</button>
              <button type="button" data-gallery-control aria-label="Next gallery photo" onClick={() => navigateGallery(1)} className="flex size-10 items-center justify-center rounded-full border border-[#443832]/45 bg-[#f6f4f8] text-[#443832] transition-colors hover:bg-[#3d1c24] hover:text-[#faf7f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946]"><ChevronRight size={18}/></button>
            </div>
            <p aria-live={isAutoPlaying ? 'off' : 'polite'} className="sr-only">{galleryIndex + 1} / {galleryLength}</p>
          </>
        )}
      </div>
    </section>
    <WishesBox event="yangon" lang={lang} initialWishes={initialWishes} />
    <footer className="bg-[#3d1c24] px-5 py-16 text-center text-[#faf7f1]"><div className="mx-auto max-w-2xl"><p className="font-serif text-4xl italic text-[#e8d5ad]">L<span className="text-white">&</span>M</p><p className="mx-auto mt-5 max-w-lg font-myanmar text-base leading-8">{t.thanks}</p><p className="mt-5 text-xs tracking-[.12em] text-white/65">{t.footer}</p><div className="mt-8 flex justify-center gap-6 text-[10px] uppercase tracking-[.17em] text-white/70"><Link href="/yangon">{t.traditional}</Link><Link href="/mawlamyinekyun">{t.reception}</Link></div><p className="mt-10 text-[9px] tracking-[.2em] text-[#e8d5ad]/70">WITH LOVE · 2026</p></div></footer><GalleryImageViewer image={selectedImage} onClose={closePhotoViewer} onPrevious={() => navigatePhoto(-1)} onNext={() => navigatePhoto(1)} />
  </main>
}
