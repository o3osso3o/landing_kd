import React from "react";
import { ArrowLink, Placeholder, SectionHead } from "./ui";

export default function FinalLandingSection() {
  return (
    <section className="section final-landing" id="final">
      <SectionHead number="08" eyebrow="Final Landing Page" title={<>사용자의 일상에서 시작하는<br /><em>새로운 광동</em>입니다.</>} copy="브랜드 메시지, 상황 기반 제품 찾기, 최근 이야기, 대량 구매와 정기구독 진입을 하나의 흐름에 담았습니다." />
      <div className="landing-showcase">
        <Placeholder label="FULL LANDING PAGE MOCKUP" className="landing-long" />
        <div className="showcase-note"><span>FINAL RESULT</span><h3>Kwangdong<br />Main Web</h3><p>Responsive landing page<br />Desktop · Tablet · Mobile</p><ArrowLink>View Detail</ArrowLink></div>
      </div>
    </section>
  );
}
