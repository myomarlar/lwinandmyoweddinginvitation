import { EventPage } from '@/components/wedding/event-page'
import { cms } from '@/lib/cms'
import { getWeddingWishes } from '@/lib/wedding-wishes'

export const metadata = {
  title: 'Yangon Wedding Ceremony | Lwin Moe Htun & Myo MarLar',
  description: 'Join Lwin Moe Htun and Myo MarLar for their Yangon wedding ceremony.',
  alternates: { canonical: '/yangon' },
  openGraph: {
    title: 'Yangon Wedding Ceremony | Lwin Moe Htun & Myo MarLar',
    description: 'Join Lwin Moe Htun and Myo MarLar for their Yangon wedding ceremony.',
    url: '/yangon',
    images: [{ url: '/wedding-hero.png', width: 1200, height: 1800, alt: 'Lwin Moe Htun and Myo MarLar celebrating together' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yangon Wedding Ceremony | Lwin Moe Htun & Myo MarLar',
    description: 'Join Lwin Moe Htun and Myo MarLar for their Yangon wedding ceremony.',
    images: ['/wedding-hero.png'],
  },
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
