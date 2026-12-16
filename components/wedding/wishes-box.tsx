'use client'

import { useState, type FormEvent } from 'react'
import { createWeddingWish } from '@/lib/wedding-wishes-actions'
import { copy, type Language } from '@/lib/wedding-content'
import type { WeddingEvent, WeddingWish } from '@/lib/wedding-wishes-types'

type Props = {
  event: WeddingEvent
  lang: Language
  initialWishes: WeddingWish[]
}

export function WishesBox({ event, lang, initialWishes }: Props) {
  const [wishes, setWishes] = useState(initialWishes)
  const [guestName, setGuestName] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const labels = copy[lang]

  async function handleSubmit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault()
    setIsSubmitting(true)
    setStatus('idle')

    try {
      const result = await createWeddingWish({ event, guestName, message, website })
      if (!result.ok) {
        setStatus('error')
        return
      }
      if (result.wish) setWishes((current) => [result.wish as WeddingWish, ...current].slice(0, 24))
      setGuestName('')
      setMessage('')
      setWebsite('')
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section aria-labelledby="wishes-title" className="bg-[#eee8dd] px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[.85fr_1.15fr] md:items-start md:gap-16">
        <div>
          <p className="eyebrow text-[#9a7946]">{labels.wishesKicker}</p>
          <h2 id="wishes-title" className="mt-4 font-serif text-2xl leading-relaxed italic">{labels.wishesTitle}</h2>
          <p className="mt-4 text-sm leading-7 text-[#75685f]">{labels.wishesDescription}</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 border border-[#c7ad7d]/70 bg-[#faf7f1] p-5 sm:p-7">
          <label className="text-xs tracking-[.08em] text-[#443832]">
            {labels.wishesName}
            <input
              value={guestName}
              onChange={(event) => setGuestName(event.target.value)}
              autoComplete="name"
              maxLength={80}
              required
              className="mt-2 block w-full border border-[#ded5c7] bg-white px-4 py-3 text-sm text-[#443832] outline-none transition focus:border-[#9a7946]"
            />
          </label>
          <label className="text-xs tracking-[.08em] text-[#443832]">
            {labels.wishesMessage}
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={labels.wishesPlaceholder}
              maxLength={500}
              rows={4}
              required
              className="mt-2 block w-full resize-y border border-[#ded5c7] bg-white px-4 py-3 text-sm leading-7 text-[#443832] outline-none transition placeholder:text-[#9b9086] focus:border-[#9a7946]"
            />
          </label>
          <label className="sr-only" aria-hidden="true">
            Website
            <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
          </label>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-11 items-center justify-center border border-[#3d1c24] bg-[#3d1c24] px-6 py-3 text-xs uppercase tracking-[.13em] text-[#faf7f1] transition hover:border-[#8f6e3d] hover:bg-[#8f6e3d] disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting ? '…' : labels.wishesSubmit}
            </button>
            {status === 'success' && <p role="status" className="text-sm leading-6 text-[#54704c]">{labels.wishesSuccess}</p>}
            {status === 'error' && <p role="alert" className="text-sm leading-6 text-[#8c3434]">{labels.wishesError}</p>}
          </div>
        </form>
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-[#c7ad7d]/50 pt-8">
        <ul aria-live="polite" className="grid gap-x-10 md:grid-cols-2">
          {wishes.length === 0
            ? <li className="py-3 text-sm leading-7 text-[#75685f]">{labels.wishesEmpty}</li>
            : wishes.map((wish) => (
                <li key={wish.id} className="border-b border-[#d9cbb6] py-5 last:border-b-0">
                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#443832]">{wish.message}</p>
                  <p className="mt-2 text-xs tracking-[.04em] text-[#8f6e3d]">{wish.guestName}</p>
                </li>
              ))}
        </ul>
      </div>
    </section>
  )
}
