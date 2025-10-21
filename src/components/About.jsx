export function About({ profile }) {
  return (
    <section id="about" className="section">
      <div className="container reveal">
        <h2 className="section-title">About</h2>
        <div className="card">
          <p>{profile.summary}</p>
        </div>
      </div>
    </section>
  );
}
