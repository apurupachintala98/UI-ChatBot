type Props = {
  title: string
}

export function ArtifactPanel({ title }: Props) {
  return (
    <div className="artifact">
      <div className="artifact-toolbar">
        <div className="actions">
          <button className="chip">Copy</button>
          <button className="chip">Publish</button>
        </div>
      </div>
      <article className="doc">
        <h2>{title}</h2>
        <p>
          India stands as one of the world's most fascinating and complex nations, a land where ancient traditions
          coexist with cutting‑edge technology, where hundreds of languages are spoken across diverse landscapes, and
          where over 1.4 billion people call home. From the snow‑capped Himalayas to the coastal plains of the South,
          India's geography mirrors its cultural and linguistic breadth.
        </p>
        <p>
          Over millennia, India has absorbed and transformed influences from within and beyond its borders, giving rise
          to rich philosophies, sciences, cuisines, and arts. Today, the nation continues to evolve—balancing rapid
          modernization with deep‑rooted heritage.
        </p>
      </article>
    </div>
  )
}
