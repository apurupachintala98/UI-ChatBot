"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  left: React.ReactNode
  right: React.ReactNode
  initialPercent?: number // width of left pane
  minLeft?: number
  minRight?: number
}

export function SplitPane({ left, right, initialPercent = 50, minLeft = 240, minRight = 280 }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [percent, setPercent] = useState(initialPercent)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    function onMove(e: MouseEvent | TouchEvent) {
      if (!dragging || !containerRef.current) return
      const container = containerRef.current
      const rect = container.getBoundingClientRect()
      const clientX = "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX
      let newPx = clientX - rect.left
      // Respect min widths
      newPx = Math.max(minLeft, Math.min(rect.width - minRight, newPx))
      const newPct = (newPx / rect.width) * 100
      setPercent(newPct)
    }
    function stop() {
      setDragging(false)
      document.body.style.cursor = ""
      document.body.style.userSelect = ""
    }
    if (dragging) {
      document.addEventListener("mousemove", onMove)
      document.addEventListener("mouseup", stop)
      document.addEventListener("touchmove", onMove, { passive: false })
      document.addEventListener("touchend", stop)
      document.body.style.cursor = "col-resize"
      document.body.style.userSelect = "none"
    }
    return () => {
      document.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseup", stop)
      document.removeEventListener("touchmove", onMove as any)
      document.removeEventListener("touchend", stop)
    }
  }, [dragging, minLeft, minRight])

  return (
    <div ref={containerRef} className="relative flex w-full flex-1">
      <div style={{ width: `${percent}%` }} className="shrink-0">
        {left}
      </div>

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize panels"
        className={cn("group relative z-10 w-1 shrink-0 cursor-col-resize bg-slate-200", "hover:bg-slate-300")}
        onMouseDown={() => setDragging(true)}
        onTouchStart={() => setDragging(true)}
        title="Drag to resize"
      >
        <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-300 bg-white p-1 shadow group-hover:block">
          <div className="h-4 w-0.5 rounded bg-slate-300" />
        </div>
      </div>

      <div className="min-w-0 flex-1">{right}</div>
    </div>
  )
}
