import { EventPage } from '@/components/wedding/event-page'
import { cms } from '@/lib/cms'
import { getWeddingWishes } from '@/lib/wedding-wishes'

export const metadata = {
  title: 'Mawlamyinegyun Wedding Ceremony | Lwin Moe Htun & Myo MarLar',
  description: 'Join Lwin Moe Htun and Myo MarLar for their Mawlamyinegyun wedding ceremony.',
}

export default async function MawlamyinegyunPage() {
  const [initialWishes, galleryEntries] = await Promise.all([
    getWeddingWishes('reception'),
    cms.getEntries('gallery'),
  ])
  const galleryImages = galleryEntries
    .filter((entry) => entry.data.event === 'reception' && entry.data.status === 'published')
    .sort((first, second) => first.data.order - second.data.order)
    .map(({ data }) => ({ src: data.image, alt: data.alt }))

  return <EventPage event="reception" initialWishes={initialWishes} galleryImages={galleryImages} />
}
