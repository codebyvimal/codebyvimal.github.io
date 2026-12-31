"use client";

import { useState } from "react";

interface CopyPromptButtonProps {
  text: string;
}

export default function CopyPromptButton({ text }: CopyPromptButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`blog-copy-btn${copied ? " blog-copy-btn-copied" : ""}`}
      aria-live="polite"
    >
      {copied ? "Copied" : "Copy prompt"}
    </button>
  );
}
