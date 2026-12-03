import Link from "next/link";

export function Header() {
  return <header className="site-header"><div className="nav-wrap">
    <Link className="brand" href="/" aria-label="Lablo home"><span className="brand-mark">l<span>.</span></span><span className="brand-name">lablo</span></Link>
    <nav className="main-nav" aria-label="Main navigation"><Link href="/subjects">Subjects</Link><a href="/#how-it-works">How it works</a><Link href="/about">About</Link></nav>
    <Link className="nav-cta" href="/subjects">Find your lab <span aria-hidden="true">↗</span></Link>
  </div></header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="footer-inner"><Link className="brand footer-brand" href="/"><span className="brand-mark">l<span>.</span></span><span className="brand-name">lablo</span></Link><p>Made for BMSCE labs. Useful long after.</p><span className="footer-note">Ace every practical. <span>✳</span></span></div><div className="footer-bottom"><span>© 2026 Lablo</span><span>Built for curious minds & late-night learners.</span><Link href="/about">About Lablo</Link></div></footer>;
}
