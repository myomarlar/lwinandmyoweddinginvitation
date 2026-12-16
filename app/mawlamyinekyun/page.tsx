import { EventPage } from '@/components/wedding/event-page'
import { getWeddingWishes } from '@/lib/wedding-wishes'

export const metadata = {
  title: 'Mawlamyinegyun Wedding Reception | Lwin Moe Htun & Myo MarLar Kyaw',
  description: 'Join Lwin Moe Htun and Myo MarLar Kyaw for their Mawlamyinegyun wedding reception.',
}

export default async function MawlamyinegyunPage() {
  const initialWishes = await getWeddingWishes('reception')
  return <EventPage event="reception" initialWishes={initialWishes} />
}
