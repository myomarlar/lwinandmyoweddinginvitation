import { EventPage } from '@/components/wedding/event-page'
import { getWeddingWishes } from '@/lib/wedding-wishes'

export const metadata = {
  title: 'Yangon Wedding Ceremony | Lwin Moe Htun & Myo MarLar Kyaw',
  description: 'Join Lwin Moe Htun and Myo MarLar Kyaw for their Yangon wedding ceremony.',
}

export default async function YangonPage() {
  const initialWishes = await getWeddingWishes('yangon')
  return <EventPage event="yangon" initialWishes={initialWishes} />
}
