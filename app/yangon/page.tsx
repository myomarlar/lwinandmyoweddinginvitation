import { EventPage } from '@/components/wedding/event-page'
import { cms } from '@/lib/cms'
import { getWeddingWishes } from '@/lib/wedding-wishes'

export const metadata = {
  title: 'Yangon Wedding Ceremony | Lwin Moe Htun & Myo MarLar Kyaw',
  description: 'Join Lwin Moe Htun and Myo MarLar Kyaw for their Yangon wedding ceremony.',
}

export default async function YangonPage() {
  const [initialWishes, galleryEntries] = await Promise.all([
    getWeddingWishes('yangon'),
    cms.getEntries('gallery'),
  ])
  const galleryImages = galleryEntries
    .filter((entry) => entry.data.event === 'yangon' && entry.data.status === 'published')
    .sort((first, second) => first.data.order - second.data.order)
    .map(({ data }) => ({ src: data.image, alt: data.alt }))

  return <EventPage event="yangon" initialWishes={initialWishes} galleryImages={galleryImages} />
}
