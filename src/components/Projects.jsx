import { useMemo, useState } from 'react';

function Modal({ open, onClose, project }) {
  if (!open || !project) return null;
  return (
    <div role="dialog" aria-modal="true" onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'grid', placeItems: 'center', padding: 16 }}>
      <div className="card" style={{ maxWidth: 640 }} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginTop: 0 }}>{project.title}</h3>
        <p className="muted">{project.description}</p>
        <div className="projects-tags" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '12px 0' }}>
          {project.tags.map((t) => <span key={t} className="skill">{t}</span>)}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {project.repoUrl && <a className="btn" href={project.repoUrl} target="_blank" rel="noreferrer">Source</a>}
          {project.liveUrl && <a className="btn ghost" href={project.liveUrl} target="_blank" rel="noreferrer">Live</a>}
        </div>
      </div>
    </div>
  );
}

export function Projects({ projects }) {
  const [filter, setFilter] = useState('All');
  const [openId, setOpenId] = useState(null);

  const tags = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => p.tags.includes(filter));
  }, [projects, filter]);

  const openProject = projects.find((p) => p.id === openId) || null;

  return (
    <section id="projects" className="section">
      <div className="container reveal">
        <h2 className="section-title">Projects</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          {tags.map((t) => (
            <button key={t} className={`btn ${filter === t ? '' : 'ghost'}`} onClick={() => setFilter(t)}>{t}</button>
          ))}
        </div>
        <div className="projects-grid">
          {filtered.map((p) => (
            <article key={p.id} className="card project-card" onClick={() => setOpenId(p.id)} style={{ cursor: 'pointer' }}>
              <div className="title">{p.title}</div>
              <p className="muted" style={{ minHeight: 48 }}>{p.description}</p>
              <div className="tags">
                {p.tags.map((t) => <span key={t} className="skill">{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
      <Modal open={!!openId} onClose={() => setOpenId(null)} project={openProject} />
    </section>
  );
}
