import React from "react";
import { strategies } from "../data/content";
import { SectionHead } from "./ui";

export default function StrategySection() {
  return (
    <section className="section strategy" id="strategy">
      <SectionHead number="06" eyebrow="Design Strategy" title={<>세 가지 흐름을<br /><em>하나의 홈</em>으로 연결했습니다.</>} />
      <div className="strategy-list">
        {strategies.map((item) => <article key={item.no}><span>{item.no}</span><div className="strategy-icon">✦</div><h3>{item.title}</h3><p>{item.text}</p></article>)}
      </div>
    </section>
  );
}
