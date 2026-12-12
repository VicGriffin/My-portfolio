"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles } from "lucide-react"

type TubesApp = {
  tubes: { setColors: (colors: string[]) => void; setLightsColors: (colors: string[]) => void }
  dispose: () => void
}

const palettes = [
  { tubes: ["#a8d338", "#e87943", "#719843"], lights: ["#a8d338", "#e87943", "#cbdca7", "#719843"] },
  { tubes: ["#e87943", "#a8d338", "#cbdca7"], lights: ["#e87943", "#cbdca7", "#a8d338", "#719843"] },
  { tubes: ["#719843", "#cbdca7", "#e87943"], lights: ["#719843", "#a8d338", "#e87943", "#cbdca7"] },
]

export default function TubesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const appRef = useRef<TubesApp | null>(null)
  const paletteRef = useRef(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    let cancelled = false

    async function start() {
      if (media.matches || !canvasRef.current || appRef.current) return
      try {
        const { default: TubesCursor } = await import("threejs-components/build/cursors/tubes1.min.js")
        if (cancelled || media.matches || !canvasRef.current || appRef.current) return
        appRef.current = TubesCursor(canvasRef.current, {
          tubes: { count: 9, colors: palettes[0].tubes, lights: { intensity: 120, colors: palettes[0].lights } },
        }) as TubesApp
        setReady(true)
      } catch {
        setReady(false)
      }
    }

    function updateMotionPreference() {
      if (media.matches) {
        appRef.current?.dispose()
        appRef.current = null
        setReady(false)
      } else {
        void start()
      }
    }

    void start()
    media.addEventListener("change", updateMotionPreference)
    return () => {
      cancelled = true
      media.removeEventListener("change", updateMotionPreference)
      appRef.current?.dispose()
      appRef.current = null
    }
  }, [])

  function changeColors() {
    paletteRef.current = (paletteRef.current + 1) % palettes.length
    const palette = palettes[paletteRef.current]
    appRef.current?.tubes.setColors(palette.tubes)
    appRef.current?.tubes.setLightsColors(palette.lights)
  }

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <canvas ref={canvasRef} className="h-full w-full opacity-45 dark:opacity-60" />
      </div>
      {ready && <button type="button" onClick={changeColors} className="fixed bottom-7 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-2 font-mono text-xs text-foreground backdrop-blur-sm transition hover:border-primary sm:right-8" aria-label="Change the interactive tubes colors"><Sparkles className="h-4 w-4" /> Change colors</button>}
    </>
  )
}
