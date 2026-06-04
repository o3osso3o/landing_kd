import React from "react";
import { auditItems } from "../data/content";
import { Placeholder, SectionHead } from "./ui";

export default function BackgroundSection() {
  return (
    <>
      <section className="section background">
        <SectionHead number="02" eyebrow="Background" title={<>좋은 자산은 이미 충분했습니다.<br /><em>문제는 연결 방식</em>이었습니다.</>} />
        <div className="split-layout">
          <p className="lead-copy">광동제약은 비타500, 옥수수수염차, 경옥고처럼 대중에게 익숙한 제품을 폭넓게 보유하고 있습니다. 하지만 기존 웹사이트에서는 제품 정보와 브랜드 소식, 공식 구매 흐름이 서로 분리되어 있었습니다.</p>
          <Placeholder label="EXISTING WEBSITE AUDIT" className="wide-placeholder" />
        </div>
      </section>
      <section className="section audit">
        <SectionHead number="03" eyebrow="Website Audit" title={<>기존 경험에서 발견한<br />다섯 가지 <em>마찰 지점</em></>} />
        <div className="audit-list">
          {auditItems.map((item, index) => <div key={item}><span>0{index + 1}</span><p>{item}</p><b>+</b></div>)}
        </div>
      </section>
    </>
  );
}
