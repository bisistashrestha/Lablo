"use client";

import { useState } from "react";

export function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }
  return (
    <button
      className="copy-code"
      type="button"
      onClick={copy}
      aria-label={copied ? "Code copied" : "Copy code"}
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
