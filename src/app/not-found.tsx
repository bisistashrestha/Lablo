import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="section-kicker">404 · PAGE NOT FOUND</div>
      <h1>Looks like this page took a wrong turn.</h1>
      <p>The page may have moved, or the address may be incorrect.</p>
      <Link className="button button-dark" href="/subjects">Browse subjects <span>↗</span></Link>
    </main>
  );
}
