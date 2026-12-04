"use client";

import { useState } from "react";
import Link from "next/link";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" href="/" aria-label="l. lablo">
          <span className="brand-mark">
            l<span>.</span>
          </span>
          <span className="brand-name">lablo</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`main-nav ${open ? "menu-open" : ""}`} aria-label="Main navigation">
          <Link onClick={() => setOpen(false)} href="/subjects">
            Subjects
          </Link>
          <Link onClick={() => setOpen(false)} href="/#how-it-works">
            How it works
          </Link>
          <Link onClick={() => setOpen(false)} href="/about">
            About
          </Link>
        </nav>
        <Link className="nav-cta" href="/subjects">
          Find your lab <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="brand footer-brand" href="/" aria-label="l. lablo">
          <span className="brand-mark">
            l<span>.</span>
          </span>
          <span className="brand-name">lablo</span>
        </Link>
        <p>Made for engineering labs. Useful long after.</p>
        <span className="footer-note">
          Ace every practical. <span>✳</span>
        </span>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Lablo</span>
        <span>Built for curious minds & late-night learners.</span>
        <Link href="/about">About Lablo</Link>
      </div>
    </footer>
  );
}
