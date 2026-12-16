export type WeddingEvent = 'yangon' | 'reception'

export type WeddingWish = {
  id: number
  event: WeddingEvent
  guestName: string
  message: string
  createdAt: string
  isOwner?: boolean
}
