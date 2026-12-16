'use client'

import { useActionState, useState, type FormEvent } from 'react'
import { deleteWeddingWish, editWeddingWish, loginModerator, logoutModerator } from '@/lib/wedding-wishes-actions'
import type { WeddingWish } from '@/lib/wedding-wishes-types'
import type { WeddingRsvp } from '@/lib/wedding-rsvps'

type Props = {
  isAuthenticated: boolean
  initialWishes: WeddingWish[]
  initialRsvps: WeddingRsvp[]
}

type Feedback = { message: string; kind: 'success' | 'error' }

export function ModerationDashboard({ isAuthenticated, initialWishes, initialRsvps }: Props) {
  const [loginState, loginAction, isLoggingIn] = useActionState(loginModerator, { error: '' })
  const [wishes, setWishes] = useState(initialWishes)
  const [busyId, setBusyId] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  async function saveWish(id: number, guestName: string, message: string) {
    setBusyId(id)
    setFeedback(null)
    try {
      const result = await editWeddingWish({ id, guestName, message })
      if (!result.ok) {
        setFeedback({ message: result.error, kind: 'error' })
        return
      }
      setWishes((current) => current.map((wish) => wish.id === id ? { ...wish, guestName, message } : wish))
      setFeedback({ message: 'Wish updated.', kind: 'success' })
    } catch {
      setFeedback({ message: 'Could not update this wish. Please try again.', kind: 'error' })
    } finally {
      setBusyId(null)
    }
  }

  async function removeWish(id: number) {
    setBusyId(id)
    setFeedback(null)
    try {
      const result = await deleteWeddingWish(id)
      if (!result.ok) {
        setFeedback({ message: result.error, kind: 'error' })
        return
      }
      setWishes((current) => current.filter((wish) => wish.id !== id))
      setFeedback({ message: 'Wish deleted.', kind: 'success' })
    } catch {
      setFeedback({ message: 'Could not delete this wish. Please try again.', kind: 'error' })
    } finally {
      setBusyId(null)
    }
  }

  return (
    <main className="min-h-screen bg-[#faf7f1] px-4 py-8 text-[#443832] sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-3xl">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#c7ad7d]/60 pb-5">
          <div>
            <p className="text-xs uppercase tracking-[.2em] text-[#8f6e3d]">Lwin &amp; Myo</p>
            <h1 className="mt-2 font-serif text-2xl italic sm:text-3xl">Guest wishes</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#75685f]">Wishes appear on the invitations as soon as they are sent. You can edit or delete them here.</p>
          </div>
          {isAuthenticated && (
            <form action={logoutModerator}>
              <button className="min-h-10 border border-[#c7ad7d] px-4 py-2 text-sm hover:bg-[#eee8dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f6e3d]">
                Sign out
              </button>
            </form>
          )}
        </header>

        {!isAuthenticated ? (
          <form action={loginAction} className="mt-8 flex flex-col gap-4 border border-[#c7ad7d]/70 bg-white p-5 sm:p-7">
            <h2 className="font-serif text-xl italic">Moderator sign in</h2>
            <label className="flex flex-col gap-2 text-sm" htmlFor="moderation-password">
              Moderation secret
              <input
                id="moderation-password"
                name="password"
                type="password"
                autoComplete="current-password"
                minLength={32}
                required
                className="min-h-11 w-full border border-[#ded5c7] bg-white px-3 py-2 text-base outline-none focus:border-[#8f6e3d] focus-visible:ring-2 focus-visible:ring-[#8f6e3d]/30"
              />
            </label>
            {loginState.error && <p role="alert" className="text-sm leading-6 text-[#8c3434]">{loginState.error}</p>}
            <button disabled={isLoggingIn} className="min-h-11 self-start border border-[#3d1c24] bg-[#3d1c24] px-5 py-2 text-sm text-[#faf7f1] hover:bg-[#8f6e3d] disabled:opacity-60">
              {isLoggingIn ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        ) : (
          <>
          <section aria-labelledby="rsvp-responses-title" className="mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="rsvp-responses-title" className="font-serif text-xl italic">RSVP responses</h2>
              <span className="text-sm text-[#75685f]">{initialRsvps.length === 500 ? 'Latest 500 responses' : `${initialRsvps.length} responses`}</span>
            </div>
            {initialRsvps.length === 0 ? (
              <p className="mt-5 border border-[#ded5c7] bg-white p-5 text-sm leading-6 text-[#75685f]">No RSVP responses yet.</p>
            ) : (
              <ul className="mt-5 flex flex-col gap-3">
                {initialRsvps.map((rsvp) => (
                  <li key={rsvp.id} className="border border-[#ded5c7] bg-white p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[.12em] text-[#8f6e3d]">
                      <span>{rsvp.event === 'yangon' ? 'Yangon ceremony' : 'Mawlamyinegyun reception'}</span>
                      <time dateTime={rsvp.createdAt}>{new Date(rsvp.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' })} UTC</time>
                    </div>
                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-medium">{rsvp.guestName}</h3>
                      <span className={rsvp.attending ? 'text-sm text-[#54704c]' : 'text-sm text-[#75685f]'}>{rsvp.attending ? 'Attending' : 'Unable to attend'}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#75685f]">{rsvp.guestCount} {rsvp.guestCount === 1 ? 'guest' : 'guests'}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="guest-wishes-title" className="mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="guest-wishes-title" className="font-serif text-xl italic">Published wishes</h2>
              <span className="text-sm text-[#75685f]">{wishes.length} wishes</span>
            </div>
            {feedback && <p role={feedback.kind === 'error' ? 'alert' : 'status'} className={`mt-4 text-sm leading-6 ${feedback.kind === 'error' ? 'text-[#8c3434]' : 'text-[#54704c]'}`}>{feedback.message}</p>}
            {wishes.length === 0 ? (
              <p className="mt-5 border border-[#ded5c7] bg-white p-5 text-sm leading-6 text-[#75685f]">You&apos;re all caught up. New guest wishes will appear here.</p>
            ) : (
              <ul className="mt-5 flex flex-col gap-4">
                {wishes.map((wish) => (
                  <WishEditor
                    key={wish.id}
                    wish={wish}
                    isBusy={busyId === wish.id}
                    onSave={saveWish}
                    onDelete={removeWish}
                  />
                ))}
              </ul>
            )}
          </section>
          </>
        )}
      </div>
    </main>
  )
}

type WishEditorProps = {
  wish: WeddingWish
  isBusy: boolean
  onSave: (id: number, guestName: string, message: string) => Promise<void>
  onDelete: (id: number) => Promise<void>
}

function WishEditor({ wish, isBusy, onSave, onDelete }: WishEditorProps) {
  const [guestName, setGuestName] = useState(wish.guestName)
  const [message, setMessage] = useState(wish.message)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void onSave(wish.id, guestName, message)
  }

  function handleDelete() {
    if (window.confirm('Delete this wish permanently?')) void onDelete(wish.id)
  }

  return (
    <li className="border border-[#ded5c7] bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[.12em] text-[#8f6e3d]">
        <span>{wish.event === 'yangon' ? 'Yangon ceremony' : 'Mawlamyinegyun reception'}</span>
        <time dateTime={wish.createdAt}>{new Date(wish.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' })} UTC</time>
      </div>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        <label htmlFor={`wish-name-${wish.id}`} className="flex flex-col gap-2 text-sm text-[#75685f]">
          Guest name
          <input
            id={`wish-name-${wish.id}`}
            value={guestName}
            onChange={(event) => setGuestName(event.target.value)}
            maxLength={80}
            required
            className="min-h-11 w-full border border-[#ded5c7] bg-[#faf7f1] px-3 py-2 text-base text-[#443832] outline-none focus:border-[#8f6e3d] focus-visible:ring-2 focus-visible:ring-[#8f6e3d]/30"
          />
        </label>
        <label htmlFor={`wish-message-${wish.id}`} className="flex flex-col gap-2 text-sm text-[#75685f]">
          Wish message
          <textarea
            id={`wish-message-${wish.id}`}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={500}
            rows={3}
            required
            className="w-full resize-y border border-[#ded5c7] bg-[#faf7f1] px-3 py-2 text-base leading-6 text-[#443832] outline-none focus:border-[#8f6e3d] focus-visible:ring-2 focus-visible:ring-[#8f6e3d]/30"
          />
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" disabled={isBusy} className="min-h-11 flex-1 border border-[#3d1c24] bg-[#3d1c24] px-4 py-2 text-sm text-[#faf7f1] hover:bg-[#8f6e3d] disabled:cursor-wait disabled:opacity-60">
            {isBusy ? 'Saving…' : 'Save changes'}
          </button>
          <button type="button" disabled={isBusy} onClick={handleDelete} className="min-h-11 flex-1 border border-[#c7ad7d] px-4 py-2 text-sm hover:bg-[#eee8dd] disabled:cursor-wait disabled:opacity-60">
            Delete wish
          </button>
        </div>
      </form>
    </li>
  )
}
