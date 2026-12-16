import { HomePage } from '@/components/wedding/home-page'
import { cms } from '@/lib/cms'
import { getWeddingWishes } from '@/lib/wedding-wishes'

export default async function Page() {
  const [initialWishes, galleryEntries] = await Promise.all([
    getWeddingWishes(),
    cms.getEntries('gallery'),
  ])
  const galleryImages = galleryEntries
    .filter((entry) => entry.data.event === 'reception' && entry.data.status === 'published')
    .sort((first, second) => first.data.order - second.data.order)
    .map(({ data }) => ({ src: data.image, alt: data.alt }))

  return <HomePage initialWishes={initialWishes} galleryImages={galleryImages} />
}
