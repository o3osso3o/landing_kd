import React from "react";
import { SectionHead } from "./ui";

const menus = [
  ["광동제약", "회사소개", "연혁", "CI"],
  ["연구개발", "연구소", "연구성과", "품질관리"],
  ["지속가능경영", "ESG", "사회공헌", "윤리경영"],
  ["광동소식", "요즘 광동", "홍보센터", "채용"],
  ["제품정보", "제품 찾기", "제품 소식", "공식 구매"],
];

export default function IASection() {
  return (
    <section className="ia dark-section">
      <SectionHead number="07" eyebrow="IA Renewal" title={<>메뉴가 아니라<br /><em>목적지</em>를 보여줍니다.</>} light />
      <div className="ia-grid">{menus.map(([title, ...children], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3>{children.map((item) => <p key={item}>{item}</p>)}</article>)}</div>
    </section>
  );
}
