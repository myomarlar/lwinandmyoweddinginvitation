'use client'

import { useActionState, useState } from 'react'
import { loginModerator, logoutModerator, moderateWeddingWish } from '@/lib/wedding-wishes-actions'
import type { WeddingWish } from '@/lib/wedding-wishes-types'

type Props = {
  isAuthenticated: boolean
  initialWishes: WeddingWish[]
}

export function ModerationDashboard({ isAuthenticated, initialWishes }: Props) {
  const [loginState, loginAction, isLoggingIn] = useActionState(loginModerator, { error: '' })
  const [wishes, setWishes] = useState(initialWishes)
  const [busyId, setBusyId] = useState<number | null>(null)
  const [feedback, setFeedback] = useState('')

  async function moderate(id: number, status: 'approved' | 'rejected') {
    setBusyId(id)
    setFeedback('')
    try {
      const result = await moderateWeddingWish(id, status)
      if (!result.ok) {
        setFeedback(result.error)
        return
      }
      setWishes((current) => current.filter((wish) => wish.id !== id))
      setFeedback(status === 'approved' ? 'Wish approved and published.' : 'Wish rejected and kept private.')
    } catch {
      setFeedback('Could not update this wish. Please try again.')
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
            <p className="mt-2 text-sm leading-6 text-[#75685f]">Review each message before it appears on the invitations.</p>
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
          <section aria-labelledby="pending-wishes-title" className="mt-8">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id="pending-wishes-title" className="font-serif text-xl italic">Waiting for review</h2>
              <span className="text-sm text-[#75685f]">{wishes.length} pending</span>
            </div>
            {feedback && <p role="status" className="mt-4 text-sm leading-6 text-[#54704c]">{feedback}</p>}
            {wishes.length === 0 ? (
              <p className="mt-5 border border-[#ded5c7] bg-white p-5 text-sm leading-6 text-[#75685f]">You’re all caught up. New guest wishes will appear here.</p>
            ) : (
              <ul className="mt-5 flex flex-col gap-4">
                {wishes.map((wish) => (
                  <li key={wish.id} className="border border-[#ded5c7] bg-white p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[.12em] text-[#8f6e3d]">
                      <span>{wish.event === 'yangon' ? 'Yangon ceremony' : 'Mawlamyinegyun reception'}</span>
                      <time dateTime={wish.createdAt}>{new Date(wish.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' })} UTC</time>
                    </div>
                    <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7">{wish.message}</p>
                    <p className="mt-2 text-sm text-[#75685f]">— {wish.guestName}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={busyId === wish.id}
                        onClick={() => moderate(wish.id, 'approved')}
                        className="min-h-11 flex-1 border border-[#3d1c24] bg-[#3d1c24] px-4 py-2 text-sm text-[#faf7f1] hover:bg-[#8f6e3d] disabled:opacity-60 sm:flex-none"
                      >
                        Approve and publish
                      </button>
                      <button
                        type="button"
                        disabled={busyId === wish.id}
                        onClick={() => moderate(wish.id, 'rejected')}
                        className="min-h-11 flex-1 border border-[#c7ad7d] px-4 py-2 text-sm hover:bg-[#eee8dd] disabled:opacity-60 sm:flex-none"
                      >
                        Reject
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </div>
    </main>
  )
}
