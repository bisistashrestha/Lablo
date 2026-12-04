"use client";

import "./globals.css";

export default function GlobalError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <html lang="en">
      <body className="global-error-body">
        <main className="global-error-page">
          <div className="section-kicker">TEMPORARY ERROR</div>
          <h1>We couldn’t load this page.</h1>
          <p>Please try again. Your place in the lab is still here.</p>
          <button className="button button-dark" onClick={retry} type="button">Try again <span>↻</span></button>
        </main>
      </body>
    </html>
  );
}
