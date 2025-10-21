export function Timeline({ items }) {
  return (
    <section id="timeline" className="section">
      <div className="container reveal">
        <h2 className="section-title">Education & Experience</h2>
        <ol className="timeline">
          {items.map((it, idx) => (
            <li className="timeline-item" key={idx}>
              <div className="card">
                <div className="muted" style={{ fontSize: 14 }}>{it.date}</div>
                <h3 style={{ margin: '6px 0' }}>{it.title}</h3>
                <div className="muted" style={{ marginBottom: 8 }}>{it.org}</div>
                <p>{it.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
