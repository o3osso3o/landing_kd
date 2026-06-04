import React from "react";
import { quickSearch, stories } from "../data/content";
import { ArrowLink, Placeholder, SectionHead } from "./ui";

function KeyIntro({ number, title, copy }) {
  return <div className="key-intro"><span>{number}</span><h3>{title}</h3><p>{copy}</p></div>;
}

export default function KeyScreens() {
  return (
    <section className="section key-screens">
      <SectionHead number="09" eyebrow="Key Screens" title={<>핵심 화면을 따라<br /><em>경험의 흐름</em>을 살펴봅니다.</>} />
      <div className="key-block hero-key">
        <KeyIntro number="01" title="Brand Hero" copy="브랜드의 인상과 신뢰감을 먼저 전달한 뒤, 제품 탐색 섹션으로 자연스럽게 연결합니다." />
        <div className="mini-browser"><div className="browser-bar"><i /><i /><i /></div><div className="mini-hero"><small>KWANGDONG</small><h4>우리는 더 건강한<br />내일을 만듭니다.</h4><ArrowLink>지금 필요한 제품 찾기</ArrowLink></div></div>
      </div>
      <div className="key-block search-key">
        <KeyIntro number="02" title="Quick Product Search" copy="제품명보다 자신의 상태를 먼저 떠올리는 사용자의 관점에서 출발합니다." />
        <div className="search-demo"><p>어떤 도움이 필요하세요?</p><div>{quickSearch.map((item) => <button key={item}>{item}<span>→</span></button>)}</div></div>
      </div>
      <div className="key-block stories-key">
        <KeyIntro number="03" title="Recent Stories" copy="흩어져 있던 브랜드 활동을 메인에서 가볍게 살펴볼 수 있도록 구성했습니다." />
        <div className="story-demo">{stories.map(([tag, title, copy], index) => <article key={tag}><Placeholder label={`STORY 0${index + 1}`} /><small>{tag}</small><h4>{title}</h4><p>{copy}</p></article>)}</div>
      </div>
      <div className="key-block b2b-key">
        <KeyIntro number="04" title="B2B & Subscription" copy="제품 탐색 이후 구매 목적에 맞는 별도 진입점을 제공합니다." />
        <div className="b2b-demo"><article><small>FOR BUSINESS</small><h4>대량 구매 견적<br />알아보기</h4><ArrowLink>문의하기</ArrowLink></article><article><small>SUBSCRIPTION</small><h4>광동제약 정기구독<br />바로가기</h4><ArrowLink>살펴보기</ArrowLink></article></div>
      </div>
    </section>
  );
}
