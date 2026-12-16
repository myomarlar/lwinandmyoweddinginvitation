import { ModerationDashboard } from '@/components/wedding/moderation-dashboard'
import { isWeddingModerator } from '@/lib/wedding-moderation-auth'
import { getPendingWeddingWishes } from '@/lib/wedding-wishes'

export const metadata = {
  title: 'Guest Wish Moderation | Lwin Moe Htun & Myo MarLar Kyaw',
  robots: { index: false, follow: false },
}

export default async function ModerationPage() {
  const isAuthenticated = await isWeddingModerator()
  const initialWishes = isAuthenticated ? await getPendingWeddingWishes() : []

  return <ModerationDashboard isAuthenticated={isAuthenticated} initialWishes={initialWishes} />
}
