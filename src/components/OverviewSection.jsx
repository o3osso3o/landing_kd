import React from "react";
import { overviewCards } from "../data/content";
import { SectionHead } from "./ui";

export default function OverviewSection() {
  return (
    <section className="section overview" id="overview">
      <SectionHead number="01" eyebrow="Project Overview" title={<>많은 정보보다<br /><em>명확한 진입점</em>이 필요했습니다.</>} copy="광동제약이 가진 폭넓은 제품과 브랜드 자산을 사용자가 더 빠르게 이해할 수 있도록 메인 경험을 다시 설계했습니다." />
      <div className="three-cards">
        {overviewCards.map((card, index) => <article className="line-card" key={card.tag}><b>0{index + 1}</b><h3>{card.tag}</h3><p>{card.text}</p></article>)}
      </div>
    </section>
  );
}
