"use client"

type Props = {
  open: boolean
  onToggle: () => void
}

export function Sidebar({ open, onToggle }: Props) {
  return (
    <aside className={`sidebar ${open ? "open" : "collapsed"}`} aria-label="Sidebar">
      <div className="side-top">
        <button className="ghost-btn" onClick={onToggle} aria-label="Toggle sidebar">
          <span className="icon">☰</span>
          {open && <span className="label">Toggle</span>}
        </button>
      </div>

      <nav className="side-nav" aria-label="Primary">
        <button className="nav-item">
          <span className="dot plus" aria-hidden /> {open && "New chat"}
        </button>
        <button className="nav-item">
          <span className="dot" aria-hidden /> {open && "Chats"}
        </button>
        <button className="nav-item">
          <span className="dot" aria-hidden /> {open && "Projects"}
        </button>
        <button className="nav-item">
          <span className="dot" aria-hidden /> {open && "Artifacts"}
        </button>
      </nav>

      <div className="side-bottom">
        <div className="plan">{open && <span>Free plan</span>}</div>
      </div>
    </aside>
  )
}
