'use client'

import { Mail } from "lucide-react"

export function EmailButton() {
  const handleClick = () => {
    navigator.clipboard.writeText('cedricramos52@gmail.com');
    alert('Email copied to clipboard: cedricramos52@gmail.com');
  };

  return (
    <button
      onClick={handleClick}
      className="text-muted-foreground hover:text-foreground transition-colors"
      aria-label="Copy Email to Clipboard"
      type="button"
    >
      <Mail className="h-6 w-6" />
    </button>
  );
}
