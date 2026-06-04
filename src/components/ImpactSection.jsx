import React from "react";
import { SectionHead } from "./ui";

const ux = ["제품 탐색 진입 가시화", "상황 아이콘과 제품 카드 연결 강화", "최근 이야기 베스트 정보 구조 명확화", "대량 구매와 정기구독 진입 추가"];
const business = ["대량 구매 문의 진입 강화", "공식 정보 채널 인식 강화", "탐색 시간 감소 기대", "브랜드 활동 및 대표 제품 노출 강화"];

export default function ImpactSection() {
  return (
    <section className="impact dark-section">
      <SectionHead number="10" eyebrow="Expected Impact" title={<>찾는 시간을 줄이고<br /><em>연결의 기회</em>를 늘립니다.</>} light />
      <div className="impact-grid">
        {[["USER EXPERIENCE", ux], ["BUSINESS", business]].map(([title, items]) => <article key={title}><h3>{title}</h3>{items.map((item, index) => <p key={item}><span>0{index + 1}</span>{item}</p>)}</article>)}
      </div>
      <small className="impact-note">* 정성적 기대 효과이며, 실제 운영 후 사용자 데이터 기반 검증이 필요합니다.</small>
    </section>
  );
}
