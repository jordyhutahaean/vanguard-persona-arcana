"use client"

import { useEffect, useState } from "react"
import type { CSSProperties } from "react"
import "./Fireflies.css"

type Fly = { id: number; left: number; size: number; duration: number; delay: number; drift: number }

/**
 * Velvet Room style lights that float from the bottom of the screen to the top.
 * Drop <Fireflies /> anywhere inside your app. It's fixed, click-through, and sits behind the content.
 */
export default function Fireflies({ count }: { count?: number }) {
  const [flies, setFlies] = useState<Fly[]>([])

  // created after mount so server and browser never disagree (random values)
  useEffect(() => {
    const n = count ?? (window.innerWidth < 600 ? 14 : 28) // fewer on phones
    setFlies(
      Array.from({ length: n }, (_, id) => ({
        id,
        left: Math.random() * 100, // % across the screen
        size: 2 + Math.random() * 4, // px
        duration: 10 + Math.random() * 12, // seconds for one trip upward
        delay: -Math.random() * 22, // negative = already mid-flight on load
        drift: (Math.random() - 0.5) * 140, // sideways wander in px
      })),
    )
  }, [count])

  return (
    <div className="fireflies" aria-hidden="true">
      {flies.map((f) => (
        <span
          key={f.id}
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
