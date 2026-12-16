'use client'

import { useState, type FormEvent } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { createWeddingWish } from '@/lib/wedding-wishes-actions'
import { deleteOwnWeddingWish, editOwnWeddingWish } from '@/lib/wedding-wish-owner-actions'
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
  const [editingWishId, setEditingWishId] = useState<number | null>(null)
  const [editingName, setEditingName] = useState('')
  const [editingMessage, setEditingMessage] = useState('')
  const [isSavingEdit, setIsSavingEdit] = useState(false)
  const [wishActionError, setWishActionError] = useState(false)
  const labels = copy[lang]

  function startEditing(wish: WeddingWish) {
    setEditingWishId(wish.id)
    setEditingName(wish.guestName)
    setEditingMessage(wish.message)
    setWishActionError(false)
  }

  function cancelEditing() {
    setEditingWishId(null)
    setEditingName('')
    setEditingMessage('')
    setWishActionError(false)
  }

  async function handleEditSubmit(formEvent: FormEvent<HTMLFormElement>, id: number) {
    formEvent.preventDefault()
    setIsSavingEdit(true)
    setWishActionError(false)
    try {
      const result = await editOwnWeddingWish({ id, guestName: editingName, message: editingMessage })
      if (!result.ok) {
        setWishActionError(true)
        return
      }
      setWishes((current) => current.map((wish) => wish.id === id
        ? { ...wish, guestName: editingName.trim(), message: editingMessage.trim() }
        : wish))
      cancelEditing()
    } catch {
      setWishActionError(true)
    } finally {
      setIsSavingEdit(false)
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm(labels.wishesDeleteConfirm)) return
    setWishActionError(false)
    try {
      const result = await deleteOwnWeddingWish(id)
      if (!result.ok) {
        setWishActionError(true)
        return
      }
      setWishes((current) => current.filter((wish) => wish.id !== id))
    } catch {
      setWishActionError(true)
    }
  }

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
      if (result.wish) setWishes((current) => [result.wish, ...current].slice(0, 24))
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
    <section aria-labelledby="wishes-title" className="bg-[#eee8dd] px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[.8fr_1.2fr] md:items-start md:gap-16">
        <div className="md:pt-4">
          <p className="eyebrow text-[#9a7946]">{labels.wishesKicker}</p>
          <h2 id="wishes-title" className="mt-4 max-w-md font-serif text-3xl leading-relaxed italic md:text-3xl">{labels.wishesTitle}</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#75685f]">{labels.wishesDescription}</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 border border-[#c7ad7d]/70 bg-[#faf7f1] p-5 shadow-[0_18px_45px_rgba(61,28,36,.08)] sm:p-8">
          <label className="text-sm leading-6 tracking-[.04em] text-[#443832]">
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
          <label className="text-sm leading-6 tracking-[.04em] text-[#443832]">
            {labels.wishesMessage}
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={labels.wishesPlaceholder}
              maxLength={500}
              rows={3}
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
              className="inline-flex min-h-11 items-center justify-center border border-[#3d1c24] bg-[#3d1c24] px-6 py-3 text-sm uppercase tracking-[.12em] text-[#faf7f1] transition hover:border-[#8f6e3d] hover:bg-[#8f6e3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946] disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting ? '…' : labels.wishesSubmit}
            </button>
            {status === 'success' && <p role="status" className="text-sm leading-6 text-[#54704c]">{labels.wishesSuccess}</p>}
            {status === 'error' && <p role="alert" className="text-sm leading-6 text-[#8c3434]">{labels.wishesError}</p>}
          </div>
        </form>
      </div>
      <div className="mx-auto mt-14 max-w-6xl border-t border-[#c7ad7d]/50 pt-8 md:mt-16">
        <h3 className="mb-5 font-serif text-xl text-[#3d1c24]">{labels.wishesListTitle}</h3>
        <ul aria-live="polite" className="grid max-h-96 gap-4 overflow-y-auto overscroll-contain pr-2 md:grid-cols-2 lg:grid-cols-3">
          {wishes.length === 0
            ? <li className="border border-[#d9cbb6] bg-[#faf7f1] px-5 py-5">
                <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#443832]">{labels.wishesSampleMessage}</p>
                <p className="mt-3 text-sm tracking-[.04em] text-[#8f6e3d]">{labels.wishesSampleName}</p>
              </li>
            : wishes.map((wish) => (
                <li key={wish.id} className="border border-[#d9cbb6] bg-[#faf7f1] px-5 py-5 transition-colors hover:border-[#b99c69]">
                  {editingWishId === wish.id ? (
                    <form onSubmit={(formEvent) => handleEditSubmit(formEvent, wish.id)} className="flex flex-col gap-3">
                      <label className="sr-only" htmlFor={`edit-wish-name-${wish.id}`}>{labels.wishesName}</label>
                      <input
                        id={`edit-wish-name-${wish.id}`}
                        value={editingName}
                        onChange={(event) => setEditingName(event.target.value)}
                        maxLength={80}
                        required
                        className="w-full border border-[#ded5c7] bg-white px-3 py-2 text-sm text-[#443832] outline-none focus:border-[#9a7946]"
                      />
                      <label className="sr-only" htmlFor={`edit-wish-message-${wish.id}`}>{labels.wishesMessage}</label>
                      <textarea
                        id={`edit-wish-message-${wish.id}`}
                        value={editingMessage}
                        onChange={(event) => setEditingMessage(event.target.value)}
                        maxLength={500}
                        rows={3}
                        required
                        className="w-full resize-y border border-[#ded5c7] bg-white px-3 py-2 text-sm leading-6 text-[#443832] outline-none focus:border-[#9a7946]"
                      />
                      <div className="flex flex-wrap items-center gap-3">
                        <button type="submit" disabled={isSavingEdit} className="min-h-10 border border-[#3d1c24] bg-[#3d1c24] px-4 py-2 text-xs text-[#faf7f1] hover:bg-[#8f6e3d] disabled:opacity-60">
                          {isSavingEdit ? '…' : labels.wishesSave}
                        </button>
                        <button type="button" onClick={cancelEditing} className="min-h-10 px-3 py-2 text-xs text-[#75685f] underline underline-offset-4">
                          {labels.wishesCancel}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#443832]">{wish.message}</p>
                        <p className="mt-3 text-sm tracking-[.04em] text-[#8f6e3d]">{wish.guestName}</p>
                      </div>
                      {wish.isOwner && (
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => startEditing(wish)}
                            aria-label={labels.wishesEdit}
                            title={labels.wishesEdit}
                            className="inline-flex h-10 w-10 items-center justify-center border border-transparent text-[#3d1c24] transition hover:border-[#d9cbb6] hover:bg-[#eee8dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946]"
                          >
                            <Pencil aria-hidden="true" size={17} />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(wish.id)}
                            aria-label={labels.wishesDelete}
                            title={labels.wishesDelete}
                            className="inline-flex h-10 w-10 items-center justify-center border border-transparent text-[#75685f] transition hover:border-[#d9cbb6] hover:bg-[#eee8dd] hover:text-[#8c3434] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946]"
                          >
                            <Trash2 aria-hidden="true" size={17} />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </li>
              ))}
        </ul>
        {wishActionError && <p role="alert" className="mt-4 text-sm leading-6 text-[#8c3434]">{labels.wishesError}</p>}
      </div>
    </section>
  )
}
