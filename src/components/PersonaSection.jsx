import React from "react";
import { personas } from "../data/content";
import { SectionHead } from "./ui";

export default function PersonaSection() {
  return (
    <section className="section persona">
      <SectionHead number="05" eyebrow="Persona" title={<>서로 다른 두 사용자의<br /><em>탐색 속도</em>를 관찰했습니다.</>} />
      <div className="persona-grid">
        {personas.map((item, index) => (
          <article className="persona-card" key={item.name}>
            <div className="persona-top"><span>0{index + 1}</span><small>{item.type}</small></div>
            <h3>{item.name}</h3><p className="meta">{item.meta}</p><blockquote>{item.quote}</blockquote>
            <dl><dt>BEHAVIOR</dt><dd>{item.behavior}</dd><dt>PAIN POINT</dt><dd>{item.pain}</dd></dl>
          </article>
        ))}
      </div>
    </section>
  );
}
