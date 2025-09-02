"use client"

import { Paperclip, Mic } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

export function PromptComposer({
  value,
  onChange,
  onSubmit,
  placeholder,
  variant = "default",
}: {
  value: string
  onChange: (v: string) => void
  onSubmit: (p: string) => void
  placeholder?: string
  variant?: "default" | "floating"
}) {
  const [sending, setSending] = useState(false)

  async function handleSend() {
    if (!value.trim()) return
    setSending(true)
    try {
      onSubmit(value.trim())
    } finally {
      setSending(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault() // prevent newline
      handleSend()
    }
  }

  return (
    <div
      className={cn(
        "mx-auto max-w-2xl rounded-2xl bg-white shadow-sm ring-1 ring-slate-200",
        variant === "floating" ? "p-4" : "p-3",
      )}
    >
      <div className="flex items-start gap-3">
        <button
          className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          aria-label="Attach"
          title="Attach"
        >
          <Paperclip size={16} />
        </button>

        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
           onKeyDown={handleKeyDown}
          rows={variant === "floating" ? 2 : 3}
          placeholder={placeholder ?? "What do you want to know?"}
          className="min-h-[40px] flex-1 resize-none bg-transparent p-1 text-sm leading-6 outline-none placeholder:text-slate-400"
        />

        <button
          onClick={handleSend}
          disabled={sending}
          className={cn(
            "mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white shadow",
            "hover:bg-slate-800 disabled:opacity-60",
          )}
          aria-label="Send"
          title="Send"
        >
          <Mic size={16} />
        </button>
      </div>

     
    </div>
  )
}
