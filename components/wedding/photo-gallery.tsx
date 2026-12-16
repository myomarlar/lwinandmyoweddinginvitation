'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Dialog } from '@base-ui/react/dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export type GalleryImage = { src: string; alt: string }

type PhotoGalleryProps = {
  images: GalleryImage[]
  title: string
}

export function PhotoGallery({ images, title }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const pointerStart = useRef<{ x: number; y: number } | null>(null)
  const didSwipe = useRef(false)

  const moveCarousel = (direction: -1 | 1) => {
    setCarouselIndex((current) => (current + direction + images.length) % images.length)
  }

  const movePhoto = (direction: -1 | 1) => {
    setActiveIndex((current) =>
      current === null ? current : (current + direction + images.length) % images.length,
    )
  }

  return (
    <Dialog.Root
      open={activeIndex !== null}
      onOpenChange={(open) => {
        if (!open) setActiveIndex(null)
      }}
    >
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 text-center">
            <p className="eyebrow text-[#9a7946]">LWIN &amp; MYO</p>
            <h2 className="mt-3 font-serif text-3xl leading-relaxed italic">{title}</h2>
          </div>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Wedding photo carousel"
            tabIndex={0}
            className="relative mx-auto h-[310px] w-full max-w-[760px] touch-pan-y overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[#9a7946] sm:h-[350px] md:h-[390px]"
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') {
                event.preventDefault()
                moveCarousel(-1)
              }
              if (event.key === 'ArrowRight') {
                event.preventDefault()
                moveCarousel(1)
              }
            }}
            onPointerDown={(event) => {
              pointerStart.current = null
              if ((event.pointerType === 'mouse' && event.button !== 0) || (event.target instanceof Element && event.target.closest('[data-gallery-control]'))) return
              pointerStart.current = { x: event.clientX, y: event.clientY }
              didSwipe.current = false
            }}
            onPointerUp={(event) => {
              const start = pointerStart.current
              pointerStart.current = null
              if (!start) return
              const deltaX = event.clientX - start.x
              const deltaY = event.clientY - start.y
              if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return
              didSwipe.current = true
              moveCarousel(deltaX > 0 ? -1 : 1)
            }}
            onPointerCancel={() => { pointerStart.current = null; didSwipe.current = false }}
          >
            {[-2, -1, 0, 1, 2].map((offset) => {
              const imageIndex = (carouselIndex + offset + images.length) % images.length
              const distance = Math.abs(offset)
              const scale = distance === 0 ? 1 : distance === 1 ? 0.9 : 0.78
              const mobileLeft = offset < 0
                ? `calc(50% - ${Math.abs(offset) * 25}%)`
                : `calc(50% + ${offset * 25}%)`
              const desktopLeft = offset < 0
                ? `calc(50% - ${Math.abs(offset) * 16.5}%)`
                : `calc(50% + ${offset * 16.5}%)`

              return (
                <Dialog.Trigger
                  key={`${imageIndex}-${offset}`}
                  type="button"
                  aria-label={`View photo ${imageIndex + 1} of ${images.length}`}
                  className="home-gallery-card absolute top-1/2 block w-[min(54vw,210px)] overflow-hidden rounded-2xl border border-white/80 bg-white p-0 shadow-[0_18px_45px_rgba(33,24,31,.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a7946]"
                  style={{
                    '--gallery-left-mobile': mobileLeft,
                    '--gallery-left-desktop': desktopLeft,
                    zIndex: 5 - distance,
                    opacity: distance === 0 ? 1 : distance === 1 ? 0.88 : 0.58,
                    transform: `translate(-50%, -50%) scale(${scale})`,
                    transition: 'left 650ms cubic-bezier(.2,.7,.2,1), transform 650ms cubic-bezier(.2,.7,.2,1), opacity 650ms ease',
                  } as React.CSSProperties}
                  onClick={(event) => {
                    if (didSwipe.current) {
                      didSwipe.current = false
                      event.preventDefault()
                      return
                    }
                    setCarouselIndex(imageIndex)
                    setActiveIndex(imageIndex)
                  }}
                >
                  <Image
                    src={images[imageIndex].src}
                    alt={images[imageIndex].alt}
                    width={864}
                    height={1152}
                    sizes="(max-width: 640px) 54vw, 210px"
                    className="block aspect-[3/4] w-full object-cover"
                  />
                </Dialog.Trigger>
              )
            })}
          </div>
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              data-gallery-control
              aria-label="Previous gallery photo"
              onClick={() => moveCarousel(-1)}
              className="flex size-10 items-center justify-center rounded-full border border-[#443832]/45 bg-[#f6f4f8] text-[#443832] transition-colors hover:bg-[#3d1c24] hover:text-[#faf7f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946]"
            >
              <ChevronLeft aria-hidden="true" size={18} />
            </button>
            <p aria-live="polite" className="text-xs tracking-[.12em] text-[#81746a]">
              {carouselIndex + 1} / {images.length}
            </p>
            <button
              type="button"
              data-gallery-control
              aria-label="Next gallery photo"
              onClick={() => moveCarousel(1)}
              className="flex size-10 items-center justify-center rounded-full border border-[#443832]/45 bg-[#f6f4f8] text-[#443832] transition-colors hover:bg-[#3d1c24] hover:text-[#faf7f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a7946]"
            >
              <ChevronRight aria-hidden="true" size={18} />
            </button>
          </div>
        </div>
      </section>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[99] bg-[#2e171d]/95 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          className="fixed inset-0 z-[100] flex h-dvh w-screen flex-col bg-[#2e171d] text-[#faf7f1] outline-none"
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault()
              movePhoto(-1)
            }
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              movePhoto(1)
            }
          }}
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-8">
            <div className="flex flex-col gap-1">
              <Dialog.Title className="sr-only">Wedding photo gallery</Dialog.Title>
              <Dialog.Description className="sr-only">
                Use the arrow keys or previous and next buttons to browse the photos.
              </Dialog.Description>
              <p aria-live="polite" className="text-sm tracking-[.12em] text-[#e8d5ad]">
                {activeIndex === null ? 0 : activeIndex + 1} / {images.length}
              </p>
            </div>
            <Dialog.Close
              type="button"
              aria-label="Close photo viewer"
              className="flex size-11 items-center justify-center rounded-full border border-[#e8d5ad]/50 text-[#faf7f1] transition-colors hover:bg-[#e8d5ad]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8d5ad]"
            >
              <X aria-hidden="true" size={20} />
            </Dialog.Close>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-4 sm:px-8 sm:pb-8">
            {activeIndex !== null && (
              <figure className="relative flex h-full min-h-0 w-full min-w-0 items-center justify-center">
                <Image
                  src={images[activeIndex].src}
                  alt={images[activeIndex].alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </figure>
            )}

            <button
              type="button"
              aria-label="Previous photo"
              disabled={images.length < 2}
              onClick={() => movePhoto(-1)}
              className="absolute left-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#e8d5ad]/60 bg-[#2e171d]/75 text-[#faf7f1] shadow-lg backdrop-blur-sm transition-colors hover:bg-[#e8d5ad]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8d5ad] disabled:opacity-40 sm:left-6 sm:size-12"
            >
              <ChevronLeft aria-hidden="true" size={22} />
            </button>

            <button
              type="button"
              aria-label="Next photo"
              disabled={images.length < 2}
              onClick={() => movePhoto(1)}
              className="absolute right-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#e8d5ad]/60 bg-[#2e171d]/75 text-[#faf7f1] shadow-lg backdrop-blur-sm transition-colors hover:bg-[#e8d5ad]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8d5ad] disabled:opacity-40 sm:right-6 sm:size-12"
            >
              <ChevronRight aria-hidden="true" size={22} />
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
