import React from "react";
import { ArrowLink, Placeholder } from "./ui";

export default function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">UI/UX DESIGN · WEB RENEWAL</p>
          <h1><span>Kwangdong</span><br />Website<br /><em>Renewal</em></h1>
          <p className="hero-desc">제품 분류 중심의 웹사이트를 사용 목적 중심의 제품 탐색 경험으로 재구성했습니다.</p>
          <div className="hero-links">
            <ArrowLink href="#overview">프로젝트 보기</ArrowLink>
            <ArrowLink href="#final">결과물 보기</ArrowLink>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orange-disc" />
          <Placeholder label="FINAL LANDING PAGE" className="device-placeholder" />
          <p className="vertical-note">A HEALTHIER TOMORROW</p>
        </div>
      </div>
      <div className="hero-meta">
        <span>Personal Project</span><span>UIUX Design</span><span>React Implementation</span><span>2026</span>
      </div>
    </section>
  );
}
