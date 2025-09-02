// "use client"

// import type React from "react"

// import { cn } from "@/lib/utils"
// import { Plus, MessageSquare, Folder, Shapes } from "lucide-react"

// export function Sidebar({ open, onToggle }: { open: boolean; onToggle: () => void }) {
//   return (
//     <aside
//       className={cn(
//         "sticky top-0 h-dvh shrink-0 border-r border-slate-200 bg-[#F1ECE4]/80 backdrop-blur transition-all",
//         open ? "w-56" : "w-14",
//       )}
//       aria-label="Sidebar"
//     >
//       <div className="flex h-14 items-center px-3">
//         <button
//           onClick={onToggle}
//           className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50"
//           aria-label="Toggle sidebar"
//           title="Toggle sidebar"
//         >
//           ☰
//         </button>
//       </div>

//       <nav className="px-2 py-3 text-sm text-slate-700">
//         <SidebarItem icon={<Plus size={18} />} label="New chat" open={open} active />
//       </nav>

     
//     </aside>
//   )
// }

// function SidebarItem({
//   icon,
//   label,
//   open,
//   active = false,
// }: {
//   icon: React.ReactNode
//   label: string
//   open: boolean
//   active?: boolean
// }) {
//   return (
//     <div
//       className={cn(
//         "mb-1 flex items-center gap-3 rounded-md px-2 py-2",
//         active ? "bg-white shadow-sm ring-1 ring-slate-200" : "hover:bg-white/70",
//       )}
//       role="button"
//       tabIndex={0}
//     >
//       <span className="grid h-8 w-8 place-items-center rounded-md border border-slate-200 bg-white text-slate-700">
//         {icon}
//       </span>
//       {open && <span className="truncate">{label}</span>}
//     </div>
//   )
// }


"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Plus, MessageSquare } from "lucide-react"

type Conversation = {
  id: string
  title: string
  messages: string[] // you can replace with richer structure
}

export function Sidebar({ open, onToggle, onNewChat }: { open: boolean; onToggle: () => void; onNewChat: () => void }) {
  const router = useRouter()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)

  // function handleNewChat() {
  //   // If there’s an active conversation, save it before starting a new one
  //   if (activeId && !conversations.find((c) => c.id === activeId)) {
  //     setConversations((prev) => [
  //       ...prev,
  //       { id: activeId, title: `Chat ${prev.length + 1}`, messages: [] },
  //     ])
  //   }

  //   // Start new chat
  //   const newId = crypto.randomUUID()
  //   setActiveId(newId)
  //   router.push("/") // reset to main page
  // }

  function handleSelectChat(id: string) {
    setActiveId(id)
    router.push("/") // navigate to main page (restore chat)
  }

  return (
    <aside
      className={cn(
        "sticky top-0 h-dvh shrink-0 border-r border-slate-200 bg-[#F1ECE4]/80 backdrop-blur transition-all",
        open ? "w-56" : "w-14",
      )}
      aria-label="Sidebar"
    >
      {/* Toggle button */}
      <div className="flex h-14 items-center px-3">
        <button
          onClick={onToggle}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50"
          aria-label="Toggle sidebar"
          title="Toggle sidebar"
        >
          ☰
        </button>
      </div>

      {/* Sidebar content */}
      <nav className="px-2 py-3 text-sm text-slate-700 space-y-2">
        {/* New Chat button */}
        <SidebarItem
          icon={<Plus size={18} />}
          label="New chat"
          open={open}
          active={!activeId}
          onClick={onNewChat}
        />

        {/* Conversation history */}
        {conversations.map((c) => (
          <SidebarItem
            key={c.id}
            icon={<MessageSquare size={18} />}
            label={c.title}
            open={open}
            active={activeId === c.id}
            onClick={() => handleSelectChat(c.id)}
          />
        ))}
      </nav>
    </aside>
  )
}

function SidebarItem({
  icon,
  label,
  open,
  active = false,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  open: boolean
  active?: boolean
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "mb-1 flex cursor-pointer items-center gap-3 rounded-md px-2 py-2",
        active ? "bg-white shadow-sm ring-1 ring-slate-200" : "hover:bg-white/70",
      )}
      role="button"
      tabIndex={0}
    >
      <span className="grid h-8 w-8 place-items-center rounded-md border border-slate-200 bg-white text-slate-700">
        {icon}
      </span>
      {open && <span className="truncate">{label}</span>}
    </div>
  )
}
