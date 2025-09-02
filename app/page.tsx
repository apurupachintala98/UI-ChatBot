"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { PromptComposer } from "@/components/prompt-composer"
import { SplitPane } from "@/components/split-pane"
import { cn } from "@/lib/utils"

export default function HomePage() {
  // UI state
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [hasPrompted, setHasPrompted] = useState(false)
  const [messages, setMessages] = useState<string[]>([])
  const [draft, setDraft] = useState("")

  function handleSubmit(prompt: string) {
    setHasPrompted(true)
    setMessages((prev) => [...prev, prompt, mockAssistantResponse(prompt)])
    setDraft("")
  }

   function handleNewChat() {
    setMessages([])
    setDraft("")
    setHasPrompted(false)
  }


  return (
    <div className="min-h-dvh bg-[#F7F4EE] text-slate-900">
      <div className="flex">
        <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen((s) => !s)} onNewChat={handleNewChat} />

        <main className={cn("flex-1 min-h-dvh transition-all")}>
          {!hasPrompted ? (
            <WelcomeScreen
              onSubmit={handleSubmit}
              draft={draft}
              setDraft={setDraft}
              toggleSidebar={() => setSidebarOpen((s) => !s)}
            />
          ) : (
            <Workspace
              messages={messages}
              onSubmit={handleSubmit}
              draft={draft}
              setDraft={setDraft}
              toggleSidebar={() => setSidebarOpen((s) => !s)}
            />
          )}
        </main>
      </div>
    </div>
  )
}

function WelcomeScreen({
  onSubmit,
  draft,
  setDraft,
  toggleSidebar,
}: {
  onSubmit: (p: string) => void
  draft: string
  setDraft: (v: string) => void
  toggleSidebar: () => void
}) {
  return (
    <div className="relative flex items-center justify-center min-h-dvh">
      <div className="mx-auto w-full px-4 text-center">
        <h1 className="mt-6 text-pretty text-4xl md:text-5xl font-serif text-slate-800">
          <span className="text-amber-600"></span> How can I help you today?
        </h1>
        <div className="mt-8">
          <PromptComposer
            value={draft}
            onChange={setDraft}
            onSubmit={onSubmit}
            variant="floating"
          />
        </div>
      </div>
    </div>
  )
}

function Workspace({
  messages,
  onSubmit,
  draft,
  setDraft,
  toggleSidebar,
}: {
  messages: string[]
  onSubmit: (p: string) => void
  draft: string
  setDraft: (v: string) => void
  toggleSidebar: () => void
}) {
  return (
    <div className="flex flex-col min-h-dvh">
      {/* <header className="h-14 flex items-center border-b border-slate-200 bg-white/80 backdrop-blur px-4">
        <button
          onClick={toggleSidebar}
          className="rounded-md border border-slate-200 bg-white px-2 py-1 text-sm shadow-sm hover:bg-slate-50"
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
        <div className="ml-3 text-sm text-slate-600">Untitled </div>
      </header> */}

      <SplitPane
        minLeft={280}
        minRight={320}
        initialPercent={55}
        left={
          <div className="flex h-[calc(100dvh-56px)] flex-col justify-between">
            <div className="flex-1 overflow-auto px-6 py-6">
              {messages.length === 0 ? (
                <p className="text-slate-600">Start a conversation…</p>
              ) : (
                <div className="space-y-6">
                  {messages.map((m, i) => (
                    <div key={i} className={i % 2 === 0 ? "text-slate-900" : "text-slate-700"}>
                      <MessageBubble role={i % 2 === 0 ? "user" : "assistant"} text={m} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 bg-white px-4 py-4">
              <PromptComposer value={draft} onChange={setDraft} onSubmit={onSubmit} placeholder="Reply..." />
            </div>
          </div>
        }
        right={
          <article className="h-[calc(100dvh-56px)] overflow-auto bg-white p-8">
            <h2 className="font-serif text-2xl font-semibold">India: A Nation of Diversity and Transformation</h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              India stands as one of the world’s most fascinating and complex nations—a land where ancient traditions
              coexist with modern technology, hundreds of languages are spoken across diverse landscapes, and over 1.4
              billion people call it home. From the snow-capped Himalayas to vibrant coastal cities, its story is one of
              resilience, innovation, and transformation.
            </p>
          </article>
        }
      />
    </div>
  )
}

function MessageBubble({ role, text }: { role: "user" | "assistant"; text: string }) {
  const isUser = role === "user"
  return (
    <div className={cn("flex", isUser ? "justify-start" : "justify-start")}>
      <div
        className={cn(
          "rounded-2xl border px-4 py-3 shadow-sm",
          isUser ? "bg-white border-slate-200" : "bg-[#F3EFE8] border-slate-200",
        )}
      >
        <p className="text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  )
}

function mockAssistantResponse(prompt: string) {
  return `I'd be happy to help with “${prompt}”. Here's an outline and a short summary on the right.`
}
