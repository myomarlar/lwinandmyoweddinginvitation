import { HomePage } from '@/components/wedding/home-page'
import { getWeddingWishes } from '@/lib/wedding-wishes'

export default async function Page() {
  const initialWishes = await getWeddingWishes()
  return <HomePage initialWishes={initialWishes} />
}
