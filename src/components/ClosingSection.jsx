import React from "react";
import { ArrowLink } from "./ui";

export default function ClosingSection() {
  return (
    <footer className="closing">
      <div className="closing-mark">K</div>
      <p>KWANGDONG WEBSITE RENEWAL</p>
      <h2>제품 소개 중심의 웹을<br /><em>제품 탐색 중심의 경험</em>으로.</h2>
      <div className="closing-links"><ArrowLink href="https://o3osso3o.github.io/kwangdong/">Prototype</ArrowLink><ArrowLink href="#top">Back to top</ArrowLink></div>
      <div className="footer-line"><span>UX Research · IA · UI Design · Frontend Implementation</span><span>© 2026 Personal Project</span></div>
    </footer>
  );
}
