import { ModerationDashboard } from '@/components/wedding/moderation-dashboard'
import { isWeddingModerator } from '@/lib/wedding-moderation-auth'
import { getManageableWeddingWishes } from '@/lib/wedding-wishes'

export const metadata = {
  title: 'Guest Wish Management | Lwin Moe Htun & Myo MarLar Kyaw',
  robots: { index: false, follow: false },
}

export default async function ModerationPage() {
  const isAuthenticated = await isWeddingModerator()
  const initialWishes = isAuthenticated ? await getManageableWeddingWishes() : []

  return <ModerationDashboard isAuthenticated={isAuthenticated} initialWishes={initialWishes} />
}
