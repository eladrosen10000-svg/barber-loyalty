// src/components/SavedCardBanner.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";

export default function SavedCardBanner() {
  const [savedSlug, setSavedSlug] = useState<string | null>(null);

  useEffect(() => {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith("fadeclub_phone_")) {
          setSavedSlug(key.replace("fadeclub_phone_", ""));
          return;
        }
      }
    } catch {
      // ignore
    }
    const match = document.cookie.match(/fadeclub_phone_([^=]+)=/);
    if (match?.[1]) {
      setSavedSlug(match[1]);
    }
  }, []);

  if (!savedSlug) return null;

  return (
    <div className="bg-amber-500/15 border-b border-amber-500/30">
      <div className="max-w-6xl mx-auto px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-amber-200 flex items-center gap-2 font-medium">
          <Sparkles className="w-4 h-4 text-amber-400" />
          יש לך כרטיסיית VIP שמורה במכשיר זה
        </span>
        <Link
          href={`/card/${savedSlug}`}
          className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold flex items-center gap-1.5 transition"
        >
          פתח את הכרטיסייה שלי
          <ArrowLeft className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}