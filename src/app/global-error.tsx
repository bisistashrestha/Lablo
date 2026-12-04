"use client";

import "./globals.css";

export default function GlobalError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body className="global-error-body">
        <head>
          <title>Lablo | Temporary Error Loading the Engineering Lab Page</title>
          <meta
            name="description"
            content="Lablo could not load this page. Retry to return to engineering lab programs, clear explanations, sample outputs, and viva preparation."
          />
          <meta name="robots" content="noindex,follow" />
        </head>
        <main id="main-content" className="global-error-page">
          <div className="section-kicker">TEMPORARY ERROR</div>
          <h1>We couldn’t load this page.</h1>
          <p>Please try again. Your place in the lab is still here.</p>
          <button className="button button-dark" onClick={retry} type="button">
            Try again <span>↻</span>
          </button>
        </main>
      </body>
    </html>
  );
}
