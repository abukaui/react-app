import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function updateField(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function submit(e) {
    e.preventDefault();
    const subject = encodeURIComponent("Hello from your portfolio");
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:abush@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="py-20 border-t border-slate-200/60 dark:border-slate-800">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <form onSubmit={submit} className="mt-6 grid gap-4 max-w-xl">
        <input
          className="rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={updateField}
          required
        />
        <input
          className="rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2"
          type="email"
          name="email"
          placeholder="Your email"
          value={form.email}
          onChange={updateField}
          required
        />
        <textarea
          className="rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 min-h-32"
          name="message"
          placeholder="Your message"
          value={form.message}
          onChange={updateField}
          required
        />
        <div>
          <button className="bg-primary text-white px-5 py-2 rounded-md">Send</button>
        </div>
      </form>
    </section>
  );
}
