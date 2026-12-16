import { ModerationDashboard } from '@/components/wedding/moderation-dashboard'
import { isWeddingModerator } from '@/lib/wedding-moderation-auth'
import { getManageableWeddingWishes } from '@/lib/wedding-wishes'
import { getManageableWeddingRsvps } from '@/lib/wedding-rsvps'

export const metadata = {
  title: 'Guest Wish Management | Lwin Moe Htun & Myo MarLar',
  robots: { index: false, follow: false },
}

export default async function ModerationPage() {
  const isAuthenticated = await isWeddingModerator()
  const [initialWishes, initialRsvps] = isAuthenticated
    ? await Promise.all([getManageableWeddingWishes(), getManageableWeddingRsvps()])
    : [[], []]

  return <ModerationDashboard isAuthenticated={isAuthenticated} initialWishes={initialWishes} initialRsvps={initialRsvps} />
}
