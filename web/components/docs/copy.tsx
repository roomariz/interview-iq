"use client";
import { useState } from "react";
export function CopyButton({ code }: { code: string }) {
  const [message, setMessage] = useState("");
  return <><button type="button" onClick={async () => {
    try { await navigator.clipboard.writeText(code); setMessage("Copied"); }
    catch { setMessage("Select and copy the code manually"); }
  }} aria-label="Copy code">Copy</button><span className="copy-status" role="status">{message}</span></>;
}
