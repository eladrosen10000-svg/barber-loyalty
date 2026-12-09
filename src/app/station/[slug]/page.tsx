// src/app/station/[slug]/page.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import QRCode from "qrcode";
import { ShieldCheck, RefreshCw, Scissors } from "lucide-react";

export default function StampStationPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [secondsLeft, setSecondsLeft] = useState<number>(20);
  const [shopName, setShopName] = useState<string>("עמדת החותמות");

  const refreshToken = useCallback(async () => {
    const res = await fetch(`/api/shop?action=token&slug=${slug}`);
    if (!res.ok) return;
    const data = await res.json();
    setSecondsLeft(data.secondsLeft);

    const scanUrl = `${window.location.origin}/card/${slug}?token=${data.token}`;
    const qr = await QRCode.toDataURL(scanUrl, {
      width: 320,
      margin: 2,
      color: { dark: "#09090b", light: "#ffffff" },
    });
    setQrDataUrl(qr);
  }, [slug]);

  useEffect(() => {
    fetch(`/api/shop?slug=${slug}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.shop?.name) setShopName(d.shop.name);
      });

    refreshToken();
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          refreshToken();
          return 20;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [slug, refreshToken]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-900/70 p-8 text-center shadow-2xl space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          עמדת חותמות מאובטחת · {shopName}
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold flex items-center justify-center gap-2">
            <Scissors className="w-6 h-6 text-amber-400" />
            סרוק לקבלת חותמת
          </h1>
          <p className="text-sm text-zinc-400">
            פתח את הכרטיסייה או את המצלמה בנייד וסרוק את הקוד
          </p>
        </div>

        <div className="bg-white p-4 rounded-3xl inline-block shadow-lg">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt="קוד חותמת מתחלף" className="w-64 h-64" />
          ) : (
            <div className="w-64 h-64 flex items-center justify-center text-zinc-500 text-sm">
              מייצר קוד...
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 text-xs text-zinc-400">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
            הקוד מתחדש בעוד <strong className="text-white">{secondsLeft}</strong> שניות
          </div>
          <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 transition-all duration-1000"
              style={{ width: `${(secondsLeft / 20) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}