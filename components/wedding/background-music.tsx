'use client'

import { useEffect, useRef, useState } from 'react'
import { Music2, Pause, Play } from 'lucide-react'
import type { Language } from '@/lib/wedding-content'

export function BackgroundMusic({ lang }: { lang: Language }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)
  const audioSrc = lang === 'my' ? '/audio/myanmar-wedding-song.mp3' : '/audio/my-whole-world-change.mp3'
  const songTitle = lang === 'my' ? 'မြန်မာမင်္ဂလာသီချင်း' : 'My whole world change from the moment I meet you'
  const compactSongTitle = lang === 'my' ? 'မင်္ဂလာသီချင်း' : 'My whole world'

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.load()
    void audio.play().catch(() => setAutoplayBlocked(true))
  }, [audioSrc])

  async function togglePlayback() {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setAutoplayBlocked(false)
      } catch {
        setAutoplayBlocked(true)
      }
      return
    }

    audio.pause()
  }

  return (
    <div className="fixed bottom-3 right-3 z-[90] sm:bottom-5 sm:right-5">
      <audio
        ref={audioRef}
        src={audioSrc}
        autoPlay
        loop
        preload="metadata"
        onPlay={() => {
          setIsPlaying(true)
          setAutoplayBlocked(false)
        }}
        onPause={() => setIsPlaying(false)}
      />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? `Pause ${songTitle}` : `Play ${songTitle}`}
        aria-pressed={isPlaying}
        title={songTitle}
        className="flex min-h-10 items-center gap-2 rounded-lg border border-wedding-gold bg-background/95 px-3 py-2 text-xs text-foreground shadow-lg backdrop-blur-sm transition-colors hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-12 sm:gap-3 sm:px-4 sm:py-3 sm:text-sm"
      >
        {isPlaying ? <Pause aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <Play aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
        <Music2 aria-hidden="true" className="h-3.5 w-3.5 text-primary sm:h-4 sm:w-4" />
        <span className="max-w-[82px] truncate sm:max-w-none">{autoplayBlocked && !isPlaying ? (lang === 'my' ? 'ဖွင့်ရန်နှိပ်ပါ' : 'Tap to play') : compactSongTitle}</span>
      </button>
    </div>
  )
}
