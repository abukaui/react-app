import { useMemo, useState } from 'react';

function isEmail(value) {
  return /.+@.+\..+/.test(value);
}

export function Contact({ emailLink }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const valid = useMemo(() => name.trim() && isEmail(email) && message.trim(), [name, email, message]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!valid) return;
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
    window.location.href = `${emailLink}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="section">
      <div className="container reveal">
        <h2 className="section-title">Contact</h2>
        <form className="card" onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gap: 12 }}>
            <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)}
              style={{ padding: 12, borderRadius: 10, border: '1px solid rgba(148,163,184,.25)', background: 'transparent', color: 'inherit' }} />
            <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
              style={{ padding: 12, borderRadius: 10, border: '1px solid rgba(148,163,184,.25)', background: 'transparent', color: 'inherit' }} />
            <textarea placeholder="Message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)}
              style={{ padding: 12, borderRadius: 10, border: '1px solid rgba(148,163,184,.25)', background: 'transparent', color: 'inherit' }} />
            <button className="btn" type="submit" disabled={!valid} aria-disabled={!valid}>Send</button>
          </div>
        </form>
      </div>
    </section>
  );
}
