"use client"

import type React from "react"

import { useState } from "react"

type Props = {
  onSubmit: (text: string) => void
  placeholder?: string
}

export function PromptComposer({ onSubmit, placeholder = "What do you want to know?" }: Props) {
  const [value, setValue] = useState("")

  function submit() {
    const v = value.trim()
    if (!v) return
    onSubmit(v)
    setValue("")
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div className="composer" role="form" aria-label="Prompt composer">
      <div className="composer-left">
        <button className="round-btn" aria-label="Attach file" type="button">
          📎
        </button>
        <button className="mode-btn" aria-haspopup="listbox" aria-expanded="false" type="button">
          Auto ▾
        </button>
      </div>

      <textarea
        className="composer-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
        rows={2}
        aria-label="Type your prompt"
      />

      <div className="composer-right">
        <button className="send-btn" aria-label="Send" onClick={submit} type="button" disabled={!value.trim()}>
          <span className="send-waves" aria-hidden />
        </button>
      </div>
    </div>
  )
}
