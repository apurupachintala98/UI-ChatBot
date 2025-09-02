"use client"

import { useEffect, useRef, useState } from "react"
import { PromptComposer } from "./PromptComposer"

export type Message = {
  id: string
  role: "user" | "assistant"
  content: string
}

type Props = {
  messages: Message[]
  onSend: (text: string) => void
}

export function ChatPanel({ messages, onSend }: Props) {
  const listRef = useRef<HTMLDivElement>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
  }, [messages])

  useEffect(() => {
    // Simulate a spinner during "generation"
    if (messages.at(-1)?.role === "user") {
      setBusy(true)
      const t = setTimeout(() => setBusy(false), 700)
      return () => clearTimeout(t)
    }
  }, [messages])

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <span className="chat-title">Untitled</span>
      </div>

      <div className="chat-scroll" ref={listRef}>
        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.role}`}>
            {m.role === "user" ? <span className="avatar">R</span> : <span className="avatar bot">A</span>}
            <div className="bubble">{m.content}</div>
          </div>
        ))}
        {busy && <div className="spinner" aria-label="Thinking…" />}
      </div>

      <div className="chat-composer">
        <PromptComposer onSubmit={onSend} placeholder="Reply to assistant…" />
      </div>
    </div>
  )
}
