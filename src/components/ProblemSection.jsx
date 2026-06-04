import React from "react";
import { SectionHead } from "./ui";

export default function ProblemSection() {
  return (
    <section className="problem dark-section">
      <SectionHead number="04" eyebrow="Problem Definition" title={<>정보의 양보다<br /><em>탐색의 방향</em>을 설계합니다.</>} light />
      <blockquote>“다양한 제품과 브랜드 활동을 보유하고 있지만, 사용자의 목적별 탐색 흐름이 분리되어 있어 정보 접근성과 전환 기회를 놓치고 있습니다.”</blockquote>
      <div className="problem-grid">
        {["제품 정보 접근성 부족", "브랜드 활동 노출 부족", "구매 전환 구조 부족"].map((text, index) => <div key={text}><span>0{index + 1}</span><p>{text}</p></div>)}
      </div>
    </section>
  );
}
