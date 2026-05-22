"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Send } from "lucide-react";

export function DemoAction({ label, endpoint, payload }: { label: string; endpoint: string; payload?: Record<string, unknown> }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "running" | "done" | "error">("idle");

  async function run() {
    setStatus("running");
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload ?? {})
    });
    setStatus(response.ok ? "done" : "error");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={run}
      disabled={status === "running"}
      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#005daa] px-3 py-2 text-sm font-black text-white shadow-sm transition hover:bg-[#004581] disabled:bg-slate-400"
    >
      {status === "running" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
      {status === "done" ? "Updated" : status === "error" ? "Try again" : label}
    </button>
  );
}
