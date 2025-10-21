export function Hero({ profile, links }) {
  return (
    <section id="home" className="section">
      <div className="container hero reveal">
        <p className="muted">Hello, I'm</p>
        <h1>
          {profile.name}
        </h1>
        <p className="subtitle">{profile.title}</p>
        <p className="muted" style={{ maxWidth: 720 }}>{profile.tagline}</p>
        <div className="hero-cta">
          <a href="#projects" className="btn">View Projects</a>
          <a href={links.email} className="btn ghost">Contact Me</a>
        </div>
      </div>
    </section>
  );
}
