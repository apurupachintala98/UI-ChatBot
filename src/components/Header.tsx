export function Header() {
  return (
    <header className="hero" aria-labelledby="hero-title">
      <div className="plan-chip">Free plan · Upgrade</div>
      <h1 className="title" id="hero-title">
        <span className="asterisk" aria-hidden>
          *
        </span>{" "}
        How was your day, R?
      </h1>
    </header>
  )
}
