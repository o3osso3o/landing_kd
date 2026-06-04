import React from "react";

export function SectionHead({ number, eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-head ${light ? "is-light" : ""}`}>
      <div className="section-kicker"><span>{number}</span><i />{eyebrow}</div>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function Placeholder({ label, className = "" }) {
  return (
    <div className={`placeholder ${className}`}>
      <span>{label}</span>
      <small>IMAGE PLACEHOLDER</small>
    </div>
  );
}

export function ArrowLink({ children, href = "#final" }) {
  return <a className="arrow-link" href={href}>{children}<b>↗</b></a>;
}
