'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { ArrowLeft, ArrowRight, MapPin, Snowflake } from 'lucide-react'
import { copy, galleryImages as defaultGalleryImages, type Language } from '@/lib/wedding-content'
import { Navigation } from '@/components/wedding/navigation'
import { BackgroundMusic } from '@/components/wedding/background-music'
import { PhotoGallery, type GalleryImage } from '@/components/wedding/photo-gallery'
import type { WeddingWish } from '@/lib/wedding-wishes-types'

type Props = {
  event: 'yangon' | 'reception'
  initialWishes: WeddingWish[]
  galleryImages?: GalleryImage[]
}
type RSVPValues = { name: string; guests: string; attending: string }

export function EventPage({ event, initialWishes, galleryImages }: Props) {
  const [lang, setLang] = useState<Language>('en')
  const [sent, setSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const t = copy[lang]
  const eventGalleryImages = galleryImages?.length
    ? galleryImages
    : defaultGalleryImages.map((src, index) => ({
        src,
        alt: `Wedding photo ${index + 1} of Lwin Moe Htun and Myo MarLar`,
      }))
  const traditional = event === 'yangon'
  const title = traditional ? t.traditionalFull : lang === 'en' ? 'Mawlamyinegyun Wedding Ceremony' : t.receptionFull
  const hero = traditional ? 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ZxFwF8jJFzq7DXhs9DUosP887ro4jX.png' : '/mawlamyinekyun-hero.png'
  const venue = traditional ? t.monastery : t.receptionVenue
  const address = traditional ? t.address : t.receptionAddress
  const eventDate = traditional ? t.dateYangon : t.dateReception
  const heroEventDate = eventDate
  const eventTime = traditional ? t.timeYangon : t.timeReception
  const mapUrl = traditional ? 'https://maps.app.goo.gl/qVuoQkQmu4VgkBdb8' : 'https://www.google.com/maps/search/?api=1&query=Mawlamyinegyun%2C+Myanmar'
  const mapEmbedUrl = traditional ? 'https://maps.google.com/maps?output=embed&q=R63G%2B69%20Yangon' : 'https://maps.google.com/maps?output=embed&q=Mawlamyinegyun%2C+Myanmar'
  const form = useForm<RSVPValues>()
  const submitRsvp = form.handleSubmit(async (values) => {
    setIsSubmitting(true)
    setSubmitError('')
    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event,
          name: values.name,
          guests: Number(values.guests),
          attending: values.attending === 'yes',
        }),
      })
      if (!response.ok) throw new Error('RSVP submission failed')
      setSent(true)
    } catch {
      setSubmitError(lang === 'my' ? 'အကြောင်းပြန်မှု မအောင်မြင်ပါ။ ထပ်မံကြိုးစားပေးပါ။' : 'We could not save your response. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  })

  return <main className={`wedding-event-page min-h-screen ${traditional ? 'bg-[#faf7f1] text-[#443832]' : 'bg-[#faf7f1] text-[#443832]'}`}>
    <Navigation lang={lang} setLang={setLang} />
    <BackgroundMusic lang={lang} />
    <section className={`event-hero relative flex min-h-[640px] items-center justify-center overflow-hidden px-5 text-center text-white md:min-h-[780px] ${traditional ? 'yangon-event-hero' : 'bg-[#4a5d80] mawlamyine-event-hero'}`} style={{ backgroundImage: traditional ? `linear-gradient(90deg,rgba(35,20,21,.48),rgba(35,20,21,.13),rgba(35,20,21,.42)),url(${hero})` : `url(${hero})` } as React.CSSProperties}><div className={`absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45 ${traditional ? '' : 'event-hero-shading'}`} style={traditional ? undefined : { backgroundImage: 'linear-gradient(90deg,rgba(35,20,21,.36),rgba(35,20,21,.18),rgba(35,20,21,.32)),linear-gradient(to bottom,rgba(0,0,0,.18) 0%,rgba(0,0,0,.08) 35%,rgba(0,0,0,.12) 70%,rgba(0,0,0,.38) 100%)' }}/>{!traditional && <div className="event-snowfall" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <span key={index} style={{ '--flake-x': `${(index * 37 + 8) % 100}%`, '--flake-y': `${(index * 53 + 9) % 84}%`, '--flake-size': `${14 + (index % 4) * 3}px`, '--flake-duration': `${9 + (index % 7) * 1.4}s`, '--flake-delay': `${(index % 9) * -1.7}s` } as React.CSSProperties}><Snowflake className="h-full w-full" strokeWidth={1.25} /></span>)}</div>}<div className="relative z-10 mx-auto max-w-4xl pt-12"><h1 className="font-myanmar text-[28px] leading-relaxed md:text-5xl">{title}</h1><p className={`mt-5 whitespace-nowrap text-[clamp(14px,5.2vw,30px)] font-semibold leading-relaxed ${lang === 'my' ? 'font-myanmar' : 'font-serif italic'}`}>{t.coupleFirstName} <span className={`text-[#e8d5ad] ${traditional ? '' : 'font-bold'}`}>{t.coupleJoiner}</span> {t.coupleSecondName}</p><p className="mt-7 text-xs tracking-[.2em] text-[#f2dfba]">{heroEventDate}</p><a href={mapUrl} target="_blank" rel="noreferrer noopener" className="mt-3 inline-flex items-center justify-center gap-2 text-sm text-white underline decoration-white/60 underline-offset-4 transition-colors hover:text-[#e8d5ad] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8d5ad]"><MapPin size={15}/><span className="min-w-0 max-w-full whitespace-pre-line break-words">{address}</span></a></div></section>
    <section className="px-5 py-16 md:py-24"><div className="mx-auto grid max-w-5xl gap-12 md:items-center md:gap-20 md:grid-cols-[.8fr_1fr]"><div><h2 className="mt-4 font-serif text-3xl leading-relaxed italic md:text-4xl">{traditional ? t.traditional : t.reception}</h2><p className="mt-5 font-myanmar text-sm leading-8 text-[#75685f]">{t.storyText}</p><Link href="/" className="mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-[.13em] text-[#8f6e3d]"><ArrowLeft size={14}/>{t.back}</Link></div><div className={`border p-7 md:p-10 ${traditional ? 'border-[#c3a66e] bg-[#f3eee5]' : 'border-[#ded5c7] bg-[#f3eee5]'}`}><p className="eyebrow text-[#9a7946]">{t.venue}</p><h3 className={`mt-3 text-3xl leading-[1.6] italic ${lang === 'my' ? 'font-myanmar' : 'font-serif'}`} style={{ lineHeight: 1.6 }}>{venue}</h3><div className="my-6 h-px bg-[#d9cbb6]"/>{traditional ? <div className="flex flex-col gap-4"><div><p className={`text-xs uppercase tracking-[.12em] text-[#9a7946] ${lang === 'my' ? 'font-myanmar' : ''}`}>{t.dateLabel}</p><p className={`mt-1 text-sm leading-7 ${lang === 'my' ? 'font-myanmar' : 'whitespace-nowrap'}`}>{eventDate}</p></div><div><p className={`text-xs uppercase tracking-[.12em] text-[#9a7946] ${lang === 'my' ? 'font-myanmar' : ''}`}>{t.timeLabel}</p><p className={`mt-1 text-sm leading-7 ${lang === 'my' ? 'font-myanmar' : ''}`}>{eventTime}</p></div><div><p className={`text-xs uppercase tracking-[.12em] text-[#9a7946] ${lang === 'my' ? 'font-myanmar' : ''}`}>{t.placeLabel}</p></div></div> : <div className="flex flex-col gap-4"><div><p className={`text-xs uppercase tracking-[.12em] text-[#9a7946] ${lang === 'my' ? 'font-myanmar' : ''}`}>{t.dateLabel}</p><p className="mt-1 text-sm leading-7">{eventDate}</p></div><div><p className={`text-xs uppercase tracking-[.12em] text-[#9a7946] ${lang === 'my' ? 'font-myanmar' : ''}`}>{t.timeLabel}</p><p className="mt-1 text-sm leading-7">{eventTime}</p></div><div><p className={`text-xs uppercase tracking-[.12em] text-[#9a7946] ${lang === 'my' ? 'font-myanmar' : ''}`}>{t.placeLabel}</p><p className="mt-1 text-sm leading-7">{t.receptionVenueAddress}</p></div></div>}{traditional && <a href={mapUrl} target="_blank" rel="noreferrer noopener" className={`mt-4 inline-block text-sm ${lang === 'my' ? 'font-myanmar' : ''} text-[#75685f] underline decoration-[#b99c69] underline-offset-4 transition-colors hover:text-[#8f6e3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f6e3d]`}><span className="min-w-0 max-w-full whitespace-pre-line break-words">{address}</span></a>}{traditional && <p className={`mt-3 text-sm leading-7 text-[#75685f] ${lang === 'my' ? 'font-myanmar' : ''}`}><span className="block">{t.constructionStop}</span>{t.ybsRoutes}</p>}<div className="mt-6 overflow-hidden border border-[#b99c69] bg-[#faf7f1] shadow-sm"><div className="relative h-56 bg-[#eee8dd] sm:aspect-[16/9] sm:h-auto"><iframe title={`${t.map}: ${venue}`} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" /></div><div className="flex flex-col items-start justify-between gap-4 border-t border-[#d9cbb6] px-4 py-4 sm:flex-row sm:items-center"><div className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#3d1c24] text-[#e8d5ad]"><MapPin size={17} aria-hidden="true" /></span><div><p className="eyebrow text-[#9a7946]">{t.map}</p><p className="mt-1 text-sm text-[#443832]">{venue}</p></div></div><a href={mapUrl} target="_blank" rel="noreferrer noopener" className="inline-flex w-full items-center justify-center gap-2 bg-[#3d1c24] px-4 py-3 text-xs font-medium text-[#faf7f1] transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f6e3d] sm:w-auto"><span>{traditional ? t.yangonMapLink : t.openMap}</span><ArrowRight size={15} aria-hidden="true" /></a></div></div></div></div></section>
    {!traditional && <section className="bg-[#eee8dd] px-5 py-16 text-center md:py-20"><p className="eyebrow text-[#9a7946]">A NOTE FROM THE COUPLE</p><h2 className="mt-4 font-serif text-3xl leading-relaxed italic md:text-4xl">{t.storyHeading}</h2><p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#75685f]">{t.storyText}</p></section>}
    <PhotoGallery images={eventGalleryImages} title={t.galleryTitle} />
    <section className="bg-[#3d1c24] px-5 py-16 text-[#faf7f1] md:py-20"><div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2 md:gap-20"><div><p className="eyebrow text-[#e8d5ad]">{t.rsvp}</p><h2 className={`mt-4 leading-relaxed ${lang === 'my' ? 'font-myanmar not-italic' : 'font-serif text-3xl italic md:text-4xl'} ${lang === 'my' ? (traditional ? 'text-sm' : 'text-lg') : ''}`}>{lang === 'my' ? 'တက်ရောက်နိုင်/ မနိုင် အကြောင်းပြန်ရန်' : t.rsvp}</h2><p className="mt-5 text-sm leading-7 text-white/70">{t.rsvpNote}</p><div className="mt-8 border-t border-[#e8d5ad]/35 pt-6"><p className={`whitespace-nowrap text-[clamp(14px,5vw,22px)] ${lang === 'my' ? 'font-myanmar' : 'font-serif italic'}`}>{t.coupleFirstName} {t.coupleJoiner} {t.coupleSecondName}</p><p className="mt-3 text-xs tracking-[.12em] text-[#e8d5ad]">{eventDate}</p></div></div><div>{sent ? <div role="status" className="border border-[#e8d5ad]/60 p-8 text-center"><p className="font-serif text-2xl italic text-[#e8d5ad]">{t.submitted}</p></div> : <form onSubmit={submitRsvp} className="flex flex-col gap-5"><label className="text-xs tracking-[.1em]">{t.name}<input {...form.register('name', { required: true })} required autoComplete="name" className="mt-2 block w-full border border-white/30 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-[#e8d5ad]" /></label><label className="text-xs tracking-[.1em]">{t.guestCount}<select {...form.register('guests', { required: true })} required defaultValue="1" className="mt-2 block w-full border border-white/30 bg-[#3d1c24] px-4 py-3 text-sm text-white outline-none focus:border-[#e8d5ad]"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></label><fieldset className="flex flex-col gap-3"><legend className="mb-3 text-xs tracking-[.1em]">{t.attending}</legend><label className="flex items-center gap-2 text-sm"><input type="radio" value="yes" {...form.register('attending', { required: true })} required className="accent-[#e8d5ad]"/>{t.yes}</label><label className="flex items-center gap-2 text-sm"><input type="radio" value="no" {...form.register('attending', { required: true })} className="accent-[#e8d5ad]"/>{t.no}</label></fieldset>{submitError && <p role="alert" className="text-sm text-[#ffd5d5]">{submitError}</p>}<button type="submit" disabled={isSubmitting} className="mt-2 inline-flex items-center justify-center gap-3 bg-[#e8d5ad] px-6 py-4 text-[10px] uppercase tracking-[.19em] text-[#3d1c24] transition hover:bg-[#ead5a6] disabled:cursor-wait disabled:opacity-60">{isSubmitting ? (lang === 'my' ? 'သိမ်းဆည်းနေသည်…' : 'Saving…') : t.submit}<ArrowRight size={14}/></button></form>}</div></div></section>
    <section aria-labelledby="wedding-gift-title" className="px-5 py-14 text-center md:py-16"><div className="mx-auto max-w-2xl"><p className="eyebrow text-[#9a7946]">{lang === 'my' ? 'မင်္ဂလာလက်ဖွဲ့' : 'Wedding Gift'}</p><h2 id="wedding-gift-title" className={`mt-4 font-serif text-4xl italic md:text-5xl ${lang === 'my' ? 'font-myanmar text-2xl not-italic md:text-3xl' : ''}`}>{lang === 'my' ? 'သင်တက်ရောက်ပေးခြင်းက အဖိုးတန်ဆုံးလက်ဆောင်ပါ' : 'Your Presence is Our Present'}</h2><p className={`mx-auto mt-5 max-w-xl text-sm leading-7 text-[#75685f] ${lang === 'my' ? 'font-myanmar' : ''}`}>{lang === 'my' ? 'မင်္ဂလာပွဲသို့ ကြွရောက်ပေးခြင်းသည် ကျွန်ုပ်တို့အတွက် အဖိုးတန်ဆုံးလက်ဆောင်ဖြစ်ပါသည်။' : 'Your presence at our wedding is the greatest gift to us.'}</p></div><div className="mx-auto mt-8 w-full max-w-md"><div className="relative"><Image src="/kbzpay-gift-qr.png" alt={lang === 'my' ? 'မင်္ဂလာလက်ဖွဲ့အတွက် KBZPay QR ကုဒ်' : 'KBZPay wedding gift QR code'} width={640} height={640} sizes="(max-width: 640px) calc(100vw - 2.5rem), 448px" className="h-auto w-full" /><span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-2xl italic tracking-tight text-[#3d1c24] sm:text-3xl">L&amp;M</span></div><p className={`mt-4 font-medium text-[#2140c0] ${lang === 'my' ? 'font-myanmar text-lg leading-relaxed md:text-2xl' : 'whitespace-nowrap text-[clamp(14px,5.5vw,25px)] tracking-[0.05rem] md:text-[30px]'}`}>{lang === 'my' ? 'KPay ဖြင့် လက်ဆောင်ပေးပို့ရန် ' : 'Scan Here for Kpay'}</p></div><div className="mx-auto mt-7 max-w-2xl"><p className={`text-sm leading-7 text-[#75685f] ${lang === 'my' ? 'font-myanmar' : ''}`}>{lang === 'my' ? 'မင်္ဂလာလက်ဖွဲ့ ပေးပို့လိုပါက အပေါ်ရှိ QR ကုဒ်ကို အသုံးပြုပေးနိုင်ပါသည်။' : 'For those who wish to send us a wedding gift, you may use the QR code above.'}</p><p className={`mt-6 font-serif text-xl italic text-[#3d1c24] ${lang === 'my' ? 'font-myanmar not-italic' : ''}`}>{lang === 'my' ? 'မေတ္တာနှင့် ဆုမွန်ကောင်းများအတွက် ကျေးဇူးအထူးတင်ရှိပါသည်။' : 'Thank You for Your Love & Blessings'}</p><p className={`mt-6 text-sm text-[#75685f] ${lang === 'my' ? 'font-myanmar' : ''}`}>{lang === 'my' ? 'ချစ်ခြင်းမေတ္တာဖြင့်' : 'With Love,'}</p><p className={`mt-1 whitespace-nowrap font-serif text-[clamp(14px,4.6vw,14px)] font-semibold italic text-[#443832] ${lang === 'my' ? 'font-myanmar not-italic' : ''}`}>{lang === 'my' ? 'မောင်လွင်မိုးထွန်း နှင့် မမျိုးမာလာကျော်' : 'Lwin Moe Htun & Myo MarLar'}</p></div></section>
    <footer className="bg-[#2e171d] px-5 py-10 text-center text-[#faf7f1]"><Link href="/" className="font-serif text-3xl italic">L<span className="text-[#e8d5ad]">&</span>M</Link><p className="mt-3 whitespace-nowrap text-[clamp(8px,3.3vw,10px)] tracking-[.06em] text-white/65">{t.footer}</p><Link href="/" className="mt-5 inline-block text-[10px] uppercase tracking-[.2em] text-[#e8d5ad]">{t.back}</Link></footer>
  </main>
}
