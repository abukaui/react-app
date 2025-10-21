function SkillPill({ label }) {
  return <span className="skill">{label}</span>;
}

export function Skills({ skills }) {
  return (
    <section id="skills" className="section">
      <div className="container reveal">
        <h2 className="section-title">Skills</h2>
        <div className="grid">
          <div className="card" style={{ gridColumn: 'span 6' }}>
            <h3>Languages</h3>
            <div className="skills">{skills.languages.map((s) => <SkillPill key={s} label={s} />)}</div>
          </div>
          <div className="card" style={{ gridColumn: 'span 6' }}>
            <h3>Frontend</h3>
            <div className="skills">{skills.frontend.map((s) => <SkillPill key={s} label={s} />)}</div>
          </div>
          <div className="card" style={{ gridColumn: 'span 6' }}>
            <h3>Backend</h3>
            <div className="skills">{skills.backend.map((s) => <SkillPill key={s} label={s} />)}</div>
          </div>
          <div className="card" style={{ gridColumn: 'span 6' }}>
            <h3>Tools</h3>
            <div className="skills">{skills.tools.map((s) => <SkillPill key={s} label={s} />)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
