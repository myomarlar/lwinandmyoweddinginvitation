'use client'

import { useEffect, useRef } from 'react'
import { Snowflake } from 'lucide-react'

type DustParticle = {
  x: number
  y: number
  velocityX: number
  velocityY: number
  opacity: number
  fade: number
  size: number
}

export function CursorEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const cursor = cursorRef.current
    const context = canvas?.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!canvas || !cursor || !context || reduceMotion) return

    let width = 0
    let height = 0
    let frame = 0
    let rotation = 0
    let particles: DustParticle[] = []

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      particles = particles.filter((particle) => particle.opacity > 0.025)

      particles.forEach((particle) => {
        particle.x += particle.velocityX
        particle.y += particle.velocityY
        particle.velocityY += 0.018
        particle.opacity -= particle.fade
        context.beginPath()
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        context.fillStyle = `rgba(232, 213, 173, ${particle.opacity})`
        context.fill()
      })

      if (particles.length) frame = window.requestAnimationFrame(draw)
      else frame = 0
    }

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return

      cursor.style.opacity = '1'
      cursor.style.setProperty('--cursor-x', `${event.clientX}px`)
      cursor.style.setProperty('--cursor-y', `${event.clientY}px`)
      rotation = (rotation + 5) % 360
      cursor.style.setProperty('--cursor-rotation', `${rotation}deg`)

      for (let index = 0; index < 3; index += 1) {
        particles.push({
          x: event.clientX + (Math.random() - 0.5) * 10,
          y: event.clientY + (Math.random() - 0.5) * 10,
          velocityX: (Math.random() - 0.5) * 0.7,
          velocityY: Math.random() * 0.55 + 0.25,
          opacity: Math.random() * 0.45 + 0.35,
          fade: Math.random() * 0.009 + 0.006,
          size: Math.random() * 1.5 + 0.6,
        })
      }

      if (particles.length > 140) particles = particles.slice(-140)
      if (!frame) frame = window.requestAnimationFrame(draw)
    }

    const hideCursor = () => { cursor.style.opacity = '0' }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('blur', hideCursor)
    document.addEventListener('mouseleave', hideCursor)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', hideCursor)
      document.removeEventListener('mouseleave', hideCursor)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="cursor-effects-canvas" />
      <div ref={cursorRef} aria-hidden="true" className="snow-crystal-cursor">
        <Snowflake size={25} strokeWidth={1.5} />
      </div>
    </>
  )
}
