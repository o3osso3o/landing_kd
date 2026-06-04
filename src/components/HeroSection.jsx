import React from "react";
import { ArrowLink } from "./ui";

function TabletMockup() {
  return (
    <div className="tablet-scene" aria-label="광동제약 랜딩페이지 태블릿 목업">
      <div className="tablet-hand left" />
      <div className="tablet-hand right" />
      <div className="tablet-device">
        <div className="tablet-screen">
          <div className="screen-nav">
            <span>Kwangdong</span>
            <i />
          </div>
          <div className="screen-hero">
            <small>NEW VALUE</small>
            <h3>우리는 더 건강한<br />내일을 만듭니다.</h3>
            <p>사용자의 목적과 상황에서 시작하는 제품 탐색 경험</p>
          </div>
          <div className="screen-cards">
            <span>감기</span>
            <span>피로</span>
            <span>눈 건강</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">UI/UX DESIGN · WEB RENEWAL</p>
          <h1><span>Kwangdong</span><br />Website<br /><em>Renewal</em></h1>
          <p className="hero-desc">제품 분류 중심의 기존 웹사이트를 사용 목적 중심의 제품 탐색 경험으로 재구성했습니다.</p>
          <div className="hero-links">
            <ArrowLink href="#overview">프로젝트 보기</ArrowLink>
            <ArrowLink href="#final">결과물 보기</ArrowLink>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orange-disc" />
          <TabletMockup />
          <p className="vertical-note">A HEALTHIER TOMORROW</p>
        </div>
      </div>
      <div className="hero-meta">
        <span>Personal Project</span><span>UIUX Design</span><span>React Implementation</span><span>2026</span>
      </div>
    </section>
  );
}
