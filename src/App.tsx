"use client"

import { useMemo, useState } from "react"
import { Sidebar } from "./components/Sidebar"
import { Header } from "./components/Header"
import { PromptComposer } from "./components/PromptComposer"
import { SplitPane } from "./components/SplitPane"
import { ChatPanel, type Message } from "./components/ChatPanel"
import { ArtifactPanel } from "./components/ArtifactPanel"

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [hasStarted, setHasStarted] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])

  function handleSubmit(prompt: string) {
    setHasStarted(true)
    const user: Message = { id: crypto.randomUUID(), role: "user", content: prompt }
    setMessages((prev) => [...prev, user])

    // Mock assistant response
    setTimeout(() => {
      const assistant: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Here's a concise draft artifact based on your request. The full document preview is on the right. You can keep chatting below.",
      }
      setMessages((prev) => [...prev, assistant])
    }, 600)
  }

  const welcome = useMemo(() => {
    return (
      <main className="welcome">
        <Header />
        <div className="welcome-composer">
          <PromptComposer onSubmit={handleSubmit} placeholder="How can I help you today?" />
        </div>
      </main>
    )
  }, [])

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen((o) => !o)} />

      <div className="content-area" data-has-started={hasStarted}>
        {!hasStarted ? (
          welcome
        ) : (
          <SplitPane initialLeftPercent={48}>
            <ChatPanel messages={messages} onSend={handleSubmit} />
            <ArtifactPanel title="India: A Nation of Diversity and Transformation" />
          </SplitPane>
        )}
      </div>
    </div>
  )
}
