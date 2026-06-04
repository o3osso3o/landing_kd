import React from "react";

export default function Header() {
  return (
    <header className="site-header">
      <a className="logo" href="#top"><span>K</span>KWANGDONG</a>
      <nav>
        <a href="#overview">Overview</a>
        <a href="#strategy">Strategy</a>
        <a href="#final">Result</a>
      </nav>
      <a className="header-cta" href="#final">View Project</a>
    </header>
  );
}
