import React from "react";

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="py-20">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
