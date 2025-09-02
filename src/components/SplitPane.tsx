"use client"

import React, { type PropsWithChildren, useEffect, useRef, useState } from "react"

type Props = PropsWithChildren<{
  initialLeftPercent?: number
}>

export function SplitPane({ initialLeftPercent = 50, children }: Props) {
  const [leftPercent, setLeftPercent] = useState(initialLeftPercent)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  useEffect(() => {
    function onMove(e: MouseEvent) {
      if (!isDragging.current || !containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const percent = Math.min(80, Math.max(20, (x / rect.width) * 100))
      setLeftPercent(percent)
      document.body.style.cursor = "col-resize"
      document.body.style.userSelect = "none"
    }
    function onUp() {
      isDragging.current = false
      document.body.style.cursor = ""
      document.body.style.userSelect = ""
    }
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }
  }, [])

  const [left, right] = React.Children.toArray(children)

  return (
    <div className="split-pane" ref={containerRef}>
      <section className="pane left" style={{ width: `${leftPercent}%` }}>
        {left}
      </section>
      <div
        className="divider"
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize panels"
        onMouseDown={() => (isDragging.current = true)}
      >
        <span className="handle" />
      </div>
      <section className="pane right" style={{ width: `${100 - leftPercent}%` }}>
        {right}
      </section>
    </div>
  )
}
