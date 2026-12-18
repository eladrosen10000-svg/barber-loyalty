// src/app/card/[slug]/page.tsx
"use client";

import { Suspense, useEffect, useState, useCallback, useRef } from "react";
import { useParams, useSearchParams } from "next/navigation";
import {
  Scissors,
  Gift,
  CalendarCheck,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Smartphone,
  Bell,
  BellRing,
  Download,
  Wallet,
} from "lucide-react";

interface ShopPublic {
  slug: string;
  name: string;
  barberName: string;
  logoUrl: string;
  logoSize: number;
  accentColor: string;
  caliUrl: string;
  totalStamps: number;
  halfwayAt: number;
  halfwayReward: string;
  finalReward: string;
}

interface Customer {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  phone: string;
  stamps: number;
  totalVisits: number;
  lastVisitAt: string;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function getContrastTextColor(hex: string): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#09090b";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55 ? "#09090b" : "#ffffff";
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

function getSavedPhone(key: string): string | null {
  try {
    const fromLs = localStorage.getItem(key);
    if (fromLs) return fromLs;
  } catch {
    // ignore
  }
  const match = document.cookie.match(new RegExp(`(?:^|; )${key}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function persistPhone(key: string, phone: string) {
  try {
    localStorage.setItem(key, phone);
  } catch {
    // ignore
  }
  document.cookie = `${key}=${encodeURIComponent(phone)}; max-age=31536000; path=/; SameSite=Lax`;
}

function CardContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const slug = params.slug;
  const scannedToken = searchParams.get("token");
  const nfcParam = searchParams.get("nfc");
  const nfcHandledRef = useRef(false);

  const [shop, setShop] = useState<ShopPublic | null>(null);
  const [vapidPublicKey, setVapidPublicKey] = useState("");
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [firstNameInput, setFirstNameInput] = useState("");
  const [lastNameInput, setLastNameInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [registering, setRegistering] = useState(false);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [showWalletTip, setShowWalletTip] = useState(false);
  const [pushEnabled, setPushEnabled] = useState(false);
  const [pushLoading, setPushLoading] = useState(false);
  const [iosTip, setIosTip] = useState(false);

  const [isAndroid, setIsAndroid] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosInstallGuide, setShowIosInstallGuide] = useState(false);
  const [walletLoading, setWalletLoading] = useState(false);

  const storageKey = `fadeclub_phone_${slug}`;

  const tryStampWithToken = useCallback(
    async (phone: string, token: string) => {
      const res = await fetch("/api/stamps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "scan", slug, phone, token }),
      });
      const data = await res.json();
      if (data.customer) setCustomer(data.customer);
      setStatusMsg({
        type: res.ok && data.success ? "ok" : "err",
        text: data.message || "אירעה שגיאה בסריקה",
      });
    },
    [slug]
  );

  const tryStampWithNfc = useCallback(
    async (phone: string, nfc: string) => {
      const res = await fetch("/api/stamps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "nfc_scan", slug, phone, nfc }),
      });
      const data = await res.json();
      if (data.customer) setCustomer(data.customer);
      setStatusMsg({
        type: res.ok && data.success ? "ok" : "err",
        text: data.message || "אירעה שגיאה בהצמדת ה-NFC",
      });

      const url = new URL(window.location.href);
      if (url.searchParams.has("nfc")) {
        url.searchParams.delete("nfc");
        window.history.replaceState({}, "", url.pathname + url.search);
      }
    },
    [slug]
  );

  useEffect(() => {
    const androidDetected = /Android/i.test(navigator.userAgent);
    const iosDetected = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    const standaloneDetected =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true;

    setIsAndroid(androidDetected);
    setIsIOS(iosDetected);
    setIsStandalone(standaloneDetected);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setInstallPrompt(null);
      setIsStandalone(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(async (reg) => {
          if ("PushManager" in window && Notification.permission === "granted") {
            const sub = await reg.pushManager.getSubscription();
            if (sub) setPushEnabled(true);
          }
        })
        .catch(() => {});
    }

    async function init() {
      try {
        const shopRes = await fetch(`/api/shop?slug=${slug}`);
        const shopData = await shopRes.json();
        if (shopData.shop) setShop(shopData.shop);
        if (shopData.vapidPublicKey) setVapidPublicKey(shopData.vapidPublicKey);

        const savedPhone = getSavedPhone(storageKey);
        if (savedPhone) {
          const custRes = await fetch(
            `/api/stamps?slug=${slug}&phone=${encodeURIComponent(savedPhone)}`
          );
          const custData = await custRes.json();
          if (custData.customer) {
            setCustomer(custData.customer);
            if (scannedToken) {
              await tryStampWithToken(savedPhone, scannedToken);
            } else if (nfcParam === "1" && !nfcHandledRef.current) {
              nfcHandledRef.current = true;
              await tryStampWithNfc(savedPhone, nfcParam);
            }
          }
        }
      } finally {
        setLoading(false);
      }
    }
    init();

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [slug, storageKey, scannedToken, nfcParam, tryStampWithToken, tryStampWithNfc]);

  async function handleAutoInstall() {
    if (isIOS) {
      setShowIosInstallGuide((prev) => !prev);
      return;
    }

    if (installPrompt) {
      await installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      if (outcome === "accepted") {
        setInstallPrompt(null);
        setIsStandalone(true);
      }
      return;
    }

    setStatusMsg({
      type: "ok",
      text: "כדי להתקין בלחיצה אחת, פתח בדפדפן Chrome ולחץ על 'התקן אפליקציה' בתפריט הדפדפן.",
    });
  }

  async function handleAddToGoogleWallet() {
    if (!customer) return;
    setWalletLoading(true);
    try {
      const res = await fetch("/api/wallet/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, phone: customer.phone }),
      });
      const data = await res.json();
      if (res.ok && data.saveUrl) {
        window.location.href = data.saveUrl;
      } else {
        setStatusMsg({
          type: "err",
          text: data.error || "Google Wallet עדיין לא הוגדר במערכת.",
        });
      }
    } catch {
      setStatusMsg({
        type: "err",
        text: "אירעה שגיאה בחיבור ל-Google Wallet.",
      });
    } finally {
      setWalletLoading(false);
    }
  }

  async function handleEnablePush() {
    if (!customer) return;

    if (isIOS && !isStandalone) {
      setIosTip(true);
      return;
    }

    if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) {
      setStatusMsg({ type: "err", text: "הדפדפן הזה לא תומך בהתראות." });
      return;
    }

    const publicKey = vapidPublicKey || process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || "";
    if (!publicKey) {
      setStatusMsg({ type: "err", text: "מפתח ההתראות חסר בהגדרות השרת." });
      return;
    }

    setPushLoading(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setStatusMsg({ type: "err", text: "לא אושרו התראות בדפדפן. אפשר לשנות בהגדרות האתר." });
        return;
      }

      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey),
      });

      const res = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          phone: customer.phone,
          subscription: sub.toJSON(),
        }),
      });

      if (res.ok) {
        setPushEnabled(true);
        setStatusMsg({ type: "ok", text: "מעולה! התזכורות החכמות הופעלו במכשיר שלך." });
      }
    } catch {
      setStatusMsg({ type: "err", text: "לא הצלחנו להפעיל התראות במכשיר זה." });
    } finally {
      setPushLoading(false);
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (registering || !firstNameInput.trim() || !lastNameInput.trim() || !phoneInput.trim()) return;

    setRegistering(true);
    try {
      const res = await fetch("/api/stamps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "register",
          slug,
          firstName: firstNameInput.trim(),
          lastName: lastNameInput.trim(),
          phone: phoneInput.trim(),
        }),
      });
      const data = await res.json();
      if (data.customer) {
        persistPhone(storageKey, data.customer.phone);
        setCustomer(data.customer);
        if (scannedToken) {
          await tryStampWithToken(data.customer.phone, scannedToken);
        } else if (nfcParam === "1") {
          nfcHandledRef.current = true;
          await tryStampWithNfc(data.customer.phone, nfcParam);
        } else {
          setStatusMsg({ type: "ok", text: data.message });
        }
      } else {
        setStatusMsg({ type: "err", text: data.error || "שגיאה בהרשמה" });
      }
    } finally {
      setRegistering(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400">
        טוען כרטיסיית VIP...
      </div>
    );
  }

  if (!shop) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-300 p-6 text-center">
        המספרה לא נמצאה. בדוק את הקישור מול הספר שלך.
      </div>
    );
  }

  const accent = shop.accentColor || "#d97706";
  const ctaTextColor = getContrastTextColor(accent);
  const logoSize = shop.logoSize || 52;
  const stamps = customer?.stamps ?? 0;
  const remainingForFinal = Math.max(0, shop.totalStamps - stamps);
  const reachedFinal = stamps >= shop.totalStamps;
  const showInstallBadge = !isStandalone && (isAndroid || isIOS || Boolean(installPrompt));

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md space-y-4">
        {showInstallBadge && (
          <div className="space-y-2">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleAutoInstall}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold shadow-lg border border-white/25 hover:brightness-110 active:scale-95 transition cursor-pointer animate-pulse"
                style={{
                  backgroundColor: accent,
                  color: ctaTextColor,
                  boxShadow: `0 6px 20px -4px ${accent}99`,
                }}
              >
                <Download className="w-3.5 h-3.5" />
                התקן אפליקציה
              </button>
            </div>

            {isIOS && showIosInstallGuide && (
              <div className="p-3.5 rounded-2xl bg-zinc-900 border border-amber-500/40 text-xs text-zinc-200 leading-relaxed">
                <strong className="block mb-1" style={{ color: accent }}>
                  התקנה מהירה באייפון (2 צעדים):
                </strong>
                1. לחץ על כפתור השיתוף בתחתית המסך (הריבוע עם החץ למעלה).
                <br />
                2. גלול ובחר <strong>&quot;הוסף למסך הבית&quot;</strong> ← <strong>הוסף</strong>.
              </div>
            )}
          </div>
        )}

        {statusMsg && (
          <div
            className={`p-3.5 rounded-2xl border flex items-center gap-3 text-sm font-medium ${
              statusMsg.type === "ok"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                : "bg-rose-500/10 border-rose-500/30 text-rose-300"
            }`}
          >
            {statusMsg.type === "ok" ? (
              <CheckCircle2 className="w-5 h-5 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0" />
            )}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <div
          className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-linear-to-br from-zinc-900 via-zinc-950 to-black p-6 shadow-2xl"
          style={{ boxShadow: `0 20px 60px -15px ${accent}25` }}
        >
          <div
            className="absolute top-0 inset-x-0 h-1.5"
            style={{ backgroundColor: accent }}
          />

          <div className="flex items-center justify-between mb-6 pt-1">
            <div className="flex items-center gap-3">
              {shop.logoUrl ? (
                <img
                  src={shop.logoUrl}
                  alt={shop.name}
                  style={{ width: logoSize, height: logoSize }}
                  className="rounded-2xl object-contain border border-zinc-700 bg-zinc-900 p-0.5"
                />
              ) : (
                <div
                  style={{ width: logoSize, height: logoSize, backgroundColor: accent, color: ctaTextColor }}
                  className="rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-inner"
                >
                  {(shop.name || "F").slice(0, 1)}
                </div>
              )}
              <div>
                <h1 className="font-bold text-lg text-white leading-tight">{shop.name}</h1>
                <p className="text-xs text-zinc-400">
                  {shop.barberName} · {customer ? customer.name : "כרטיס חבר דיגיטלי"}
                </p>
              </div>
            </div>

            <div className="text-left">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-zinc-900 border border-zinc-800"
                style={{ color: accent }}
              >
                {stamps} / {shop.totalStamps}
              </span>
            </div>
          </div>

          {!customer ? (
            <form onSubmit={handleRegister} className="space-y-4 py-2">
              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
                הצטרף למועדון של <strong className="text-white">{shop.name}</strong> (או הזן את המספר שלך כדי להתחבר לכרטיס קיים). אחרי {shop.totalStamps} תספורות:{" "}
                <strong style={{ color: accent }}>{shop.finalReward}</strong>.
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">שם פרטי</label>
                  <input
                    type="text"
                    required
                    placeholder="לדוגמה: עומר"
                    value={firstNameInput}
                    onChange={(e) => setFirstNameInput(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1.5">שם משפחה</label>
                  <input
                    type="text"
                    required
                    placeholder="לדוגמה: כהן"
                    value={lastNameInput}
                    onChange={(e) => setLastNameInput(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">מספר נייד</label>
                <input
                  type="tel"
                  required
                  placeholder="050-0000000"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={registering}
                className="w-full py-3.5 rounded-2xl font-bold text-sm border border-white/20 shadow-lg hover:brightness-110 active:scale-[0.98] transition cursor-pointer disabled:opacity-60"
                style={{ backgroundColor: accent, color: ctaTextColor, boxShadow: `0 10px 25px -5px ${accent}55` }}
              >
                {registering ? "מתחבר..." : "הוצא כרטיס VIP / התחבר"}
              </button>
            </form>
          ) : (
            <>
              <div className="grid grid-cols-5 gap-2.5 my-5">
                {Array.from({ length: shop.totalStamps }).map((_, idx) => {
                  const stampNum = idx + 1;
                  const filled = stampNum <= stamps;
                  const isHalfway = stampNum === shop.halfwayAt;
                  const isFinal = stampNum === shop.totalStamps;

                  return (
                    <div
                      key={idx}
                      className={`aspect-square rounded-2xl flex flex-col items-center justify-center border transition-all duration-300 ${
                        filled
                          ? "bg-zinc-900 border-amber-500/60 shadow-inner"
                          : "bg-zinc-900/40 border-zinc-800/80 text-zinc-600"
                      }`}
                      style={
                        filled
                          ? { borderColor: accent, backgroundColor: `${accent}18`, color: accent }
                          : undefined
                      }
                    >
                      {filled ? (
                        <Scissors className="w-5 h-5" />
                      ) : isFinal ? (
                        <Gift className="w-5 h-5 text-zinc-500" />
                      ) : isHalfway ? (
                        <Sparkles className="w-4 h-4 text-zinc-500" />
                      ) : (
                        <span className="text-xs font-semibold">{stampNum}</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800/90 space-y-1.5 text-xs">
                {reachedFinal ? (
                  <p className="text-emerald-400 font-bold text-sm flex items-center gap-2">
                    <Gift className="w-4 h-4" />
                    מגיע לך עכשיו: {shop.finalReward}! הצג מסך זה לספר.
                  </p>
                ) : (
                  <p className="text-zinc-300">
                    עוד <strong style={{ color: accent }}>{remainingForFinal}</strong> תספורות
                    לקבלת <strong>{shop.finalReward}</strong>
                  </p>
                )}
                {stamps < shop.halfwayAt && shop.halfwayReward && (
                  <p className="text-zinc-500">
                    פרס ביניים (חותמת {shop.halfwayAt}): {shop.halfwayReward}
                  </p>
                )}
                {stamps >= shop.halfwayAt && !reachedFinal && shop.halfwayReward && (
                  <p className="text-amber-400 font-medium">
                    הגעת לפרס הביניים: {shop.halfwayReward}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 mt-5">
                {shop.caliUrl && (
                  <a
                    href={shop.caliUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-2xl font-bold text-sm border border-white/20 shadow-lg hover:brightness-110 active:scale-[0.98] flex items-center justify-center gap-2 transition"
                    style={{ backgroundColor: accent, color: ctaTextColor, boxShadow: `0 10px 25px -5px ${accent}55` }}
                  >
                    <CalendarCheck className="w-4 h-4" />
                    קבע תור עכשיו
                  </a>
                )}

                {isAndroid && (
                  <button
                    type="button"
                    disabled={walletLoading}
                    onClick={handleAddToGoogleWallet}
                    className="w-full py-3 rounded-2xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
                  >
                    <Wallet className="w-4 h-4" />
                    {walletLoading ? "פותח Google Wallet..." : "הוסף ל-Google Wallet"}
                  </button>
                )}

                <button
                  type="button"
                  disabled={pushLoading}
                  onClick={handleEnablePush}
                  className={`w-full py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                    pushEnabled
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                      : "bg-zinc-900 hover:bg-zinc-800 border-zinc-700 text-zinc-100"
                  }`}
                >
                  {pushEnabled ? (
                    <>
                      <BellRing className="w-4 h-4" />
                      תזכורות אוטומטיות לתור פעילות ✓
                    </>
                  ) : (
                    <>
                      <Bell className="w-4 h-4" />
                      {pushLoading ? "מפעיל תזכורות..." : "קבל התראה כשהגיע הזמן להסתפר"}
                    </>
                  )}
                </button>

                {iosTip && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
                    <strong>באייפון:</strong> כדי לאפשר התראות, לחץ קודם על כפתור השיתוף למטה ←{" "}
                    <strong>הוסף למסך הבית</strong>, פתח את הכרטיסייה מהאייקון החדש, ואז לחץ כאן שוב.
                  </div>
                )}

                {!isStandalone && (
                  <button
                    type="button"
                    onClick={() => setShowWalletTip((prev) => !prev)}
                    className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-medium flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4" />
                    שמור במסך הבית (גישה מהירה כמו בארנק)
                  </button>
                )}
              </div>

              {!isStandalone && showWalletTip && (
                <div className="mt-3 p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 leading-relaxed">
                  <strong className="text-zinc-200 block mb-1">איך שומרים בלחיצה אחת?</strong>
                  באייפון (Safari): לחץ על כפתור השיתוף למטה ← <strong>הוסף למסך הבית</strong>.
                  <br />
                  באנדרואיד (Chrome): לחץ על 3 הנקודות למעלה ← <strong>הוסף למסך הבית</strong>.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CustomerCardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400">
          טוען כרטיסייה...
        </div>
      }
    >
      <CardContent />
    </Suspense>
  );
}