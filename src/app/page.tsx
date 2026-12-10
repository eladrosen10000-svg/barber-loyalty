// src/app/page.tsx
import Link from "next/link";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { Scissors, QrCode, Sparkles, CalendarCheck, ArrowLeft } from "lucide-react";
import SavedCardBanner from "@/components/SavedCardBanner";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* סרגל עליון */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Scissors className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">FadeClub</span>
          </div>

          <div className="flex items-center gap-4">
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm transition cursor-pointer">
                  כניסה לספרים
                </button>
              </SignInButton>
            </Show>
            <Show when="signed-in">
              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-medium text-sm transition"
              >
                דשבורד ניהול
              </Link>
              <UserButton />
            </Show>
          </div>
        </div>
      </header>

      <SavedCardBanner />

      {/* אזור ראשי */}
      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              מועדון לקוחות דיגיטלי למספרות — ללא התקנת אפליקציה
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              הופכים כל תספורת{" "}
              <span className="text-amber-400">ללקוח קבוע שחוזר בזמן</span>
            </h1>

            <p className="text-zinc-400 text-lg leading-relaxed">
              כרטיסיית חותמות יוקרתית שנשמרת ישירות בנייד של הלקוח, מתעדכנת בסריקת
              QR מאובטחת בדלפק, מחוברת ישירות לקביעת תור ומזהה לקוחות שלא ביקרו
              כבר שבועיים.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <button className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-base flex items-center gap-2 transition shadow-lg shadow-amber-500/20 cursor-pointer">
                    הקמת כרטיסייה למספרה שלי
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </SignInButton>
              </Show>
              <Show when="signed-in">
                <Link
                  href="/dashboard"
                  className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-base flex items-center gap-2 transition shadow-lg shadow-amber-500/20"
                >
                  כניסה לדשבורד המספרה
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </Show>

              <Link
                href="/card/demo"
                className="px-6 py-3.5 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-semibold text-base transition"
              >
                צפייה בכרטיס לדוגמה
              </Link>
            </div>
          </div>

          {/* תצוגה מקדימה של הכרטיס היוקרתי */}
          <div className="relative">
            <div className="absolute -inset-4 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />
            <div className="relative rounded-3xl border border-zinc-800 bg-linear-to-br from-zinc-900 via-zinc-950 to-black p-7 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-amber-500 text-zinc-950 flex items-center justify-center font-extrabold text-lg">
                    C
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white tracking-wide">CROWN &amp; BLADE</h3>
                    <p className="text-xs text-zinc-400">Daniel · כרטיס חבר VIP</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-zinc-800 text-amber-400 text-xs font-semibold">
                  7 / 10 חותמות
                </span>
              </div>

              <div className="grid grid-cols-5 gap-3 mb-6">
                {Array.from({ length: 10 }).map((_, idx) => {
                  const filled = idx < 7;
                  const isHalfway = idx === 4;
                  const isFinal = idx === 9;
                  return (
                    <div
                      key={idx}
                      className={`aspect-square rounded-2xl flex flex-col items-center justify-center border text-xs font-bold transition ${
                        filled
                          ? "bg-amber-500/15 border-amber-500/50 text-amber-400"
                          : "bg-zinc-900/70 border-zinc-800 text-zinc-600"
                      }`}
                    >
                      {filled ? (
                        <Scissors className="w-4 h-4" />
                      ) : isFinal ? (
                        "🎁"
                      ) : isHalfway ? (
                        "50%"
                      ) : (
                        idx + 1
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-xs text-zinc-400 pt-4 border-t border-zinc-800/80">
                <span>פרס ביניים (5): 50% הנחה לתספורת</span>
                <span className="text-amber-400 font-semibold">פרס סופי: תספורת חינם</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 יתרונות מרכזיים */}
        <div className="grid md:grid-cols-3 gap-6 mt-24">
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
            <QrCode className="w-6 h-6 text-amber-400 mb-3" />
            <h3 className="font-bold text-lg mb-1.5">קוד מתחלף נגד זיופים</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              עמדת הטאבלט בדלפק מייצרת קוד QR חדש כל 20 שניות עם הגנת צינון בין ביקורים.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
            <CalendarCheck className="w-6 h-6 text-amber-400 mb-3" />
            <h3 className="font-bold text-lg mb-1.5">חיבור ישיר לזימון תורים</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              הלקוח קובע תור בלחיצת כפתור מתוך הכרטיסייה או מהודעת התזכורת.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
            <Sparkles className="w-6 h-6 text-amber-400 mb-3" />
            <h3 className="font-bold text-lg mb-1.5">החזרת לקוחות אחרי שבועיים</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              זיהוי אוטומטי של לקוחות שהתספורת שלהם כבר פחות חדה ושליחת הזמנה אישית.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}