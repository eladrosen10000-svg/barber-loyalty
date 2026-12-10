// src/app/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { UserButton } from "@clerk/nextjs";
import {
  Scissors,
  Users,
  Settings,
  QrCode,
  MessageCircle,
  Plus,
  Gift,
  ExternalLink,
  Check,
  Clock,
  Upload,
  UserPlus,
  X,
  BellRing,
  Pencil,
  Trash2,
} from "lucide-react";

interface Shop {
  slug: string;
  name: string;
  barberName: string;
  logoUrl: string;
  logoSize: number;
  teamEmails: string[];
  accentColor: string;
  caliUrl: string;
  totalStamps: number;
  halfwayAt: number;
  halfwayReward: string;
  finalReward: string;
  cooldownHours: number;
  reminderDays: number;
}

interface CustomerCadence {
  cycleDays: number;
  dueAtDays: number;
  daysSinceLast: number;
  isDue: boolean;
  isPersonal: boolean;
  smartMessage: string;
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
  hasPush?: boolean;
  cadence?: CustomerCadence;
}

export default function DashboardPage() {
  const [shop, setShop] = useState<Shop | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [tab, setTab] = useState<"customers" | "design" | "qr">("customers");
  const [joinQrUrl, setJoinQrUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [newTeamEmail, setNewTeamEmail] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [pushStatus, setPushStatus] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ firstName: "", lastName: "", phone: "", stamps: 0 });
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  async function loadDashboard() {
    const res = await fetch("/api/shop");
    if (!res.ok) return;
    const data = await res.json();
    const loadedShop: Shop = {
      ...data.shop,
      logoSize: data.shop?.logoSize ?? 52,
      teamEmails: data.shop?.teamEmails ?? [],
    };
    setShop(loadedShop);
    setCustomers(data.customers || []);

    if (!loadedShop.name) {
      setTab("design");
    }

    if (loadedShop.slug) {
      const cardUrl = `${window.location.origin}/card/${loadedShop.slug}`;
      const qr = await QRCode.toDataURL(cardUrl, { width: 320, margin: 2 });
      setJoinQrUrl(qr);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  function processLogoFile(file: File) {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxDim = 320;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL("image/png");
          setShop((prev) => (prev ? { ...prev, logoUrl: dataUrl } : prev));
        }
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  function handleAddTeamEmail() {
    if (!shop) return;
    const cleaned = newTeamEmail.trim().toLowerCase();
    if (!cleaned || !cleaned.includes("@")) return;
    if (shop.teamEmails.includes(cleaned)) {
      setNewTeamEmail("");
      return;
    }
    setShop({ ...shop, teamEmails: [...shop.teamEmails, cleaned] });
    setNewTeamEmail("");
  }

  function handleRemoveTeamEmail(email: string) {
    if (!shop) return;
    setShop({
      ...shop,
      teamEmails: shop.teamEmails.filter((e) => e !== email),
    });
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!shop) return;
    setSaving(true);
    await fetch("/api/shop", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(shop),
    });
    setSaving(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  }

  async function handleManualStamp(customerId: string, redeemFinal = false) {
    if (!shop) return;
    await fetch("/api/stamps", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "manual",
        slug: shop.slug,
        customerId,
        redeemFinal,
      }),
    });
    loadDashboard();
  }

  async function handleSaveCustomerEdit(customerId: string) {
    if (!shop) return;
    await fetch("/api/stamps", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update",
        slug: shop.slug,
        customerId,
        firstName: editForm.firstName,
        lastName: editForm.lastName,
        phone: editForm.phone,
        stamps: editForm.stamps,
      }),
    });
    setEditingId(null);
    loadDashboard();
  }

  async function handleDeleteCustomer(customerId: string) {
    if (!shop) return;
    await fetch("/api/stamps", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "delete",
        slug: shop.slug,
        customerId,
      }),
    });
    setConfirmDeleteId(null);
    loadDashboard();
  }

  async function handleSendPushReminders(forceTest = false) {
    setPushStatus("שולח התראות...");
    const res = await fetch("/api/push/cron", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ forceTest }),
    });
    const data = await res.json();
    if (res.ok) {
      setPushStatus(`נשלחו ${data.sent ?? 0} התראות בהצלחה!`);
    } else {
      setPushStatus(data.error || "שגיאה בשליחת ההתראות");
    }
    setTimeout(() => setPushStatus(""), 4000);
  }

  function getDaysSince(isoDate: string) {
    return Math.floor((Date.now() - new Date(isoDate).getTime()) / (1000 * 60 * 60 * 24));
  }

  function buildWhatsAppLink(customer: Customer) {
    if (!shop) return "#";
    const cleanPhone = customer.phone.replace(/\D/g, "").replace(/^0/, "972");
    const first = customer.firstName || customer.name.split(" ")[0] || customer.name;
    const smart = customer.cadence?.smartMessage || `היי ${first}, הגיע הזמן לחדש את הדירוג!`;
    const bookingText = shop.caliUrl ? ` קישור ישיר לתור: ${shop.caliUrl}` : "";
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(smart + bookingText)}`;
  }

  if (!shop) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400">
        טוען את דשבורד המספרה...
      </div>
    );
  }

  const overdueCustomers = customers.filter(
    (c) => c.cadence?.isDue ?? getDaysSince(c.lastVisitAt) >= shop.reminderDays
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-base block leading-none">
                {shop.name || "הקמת מספרה חדשה"}
              </span>
              <span className="text-xs text-zinc-400">ניהול מועדון לקוחות</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/station/${shop.slug}`}
              target="_blank"
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 transition"
            >
              <QrCode className="w-4 h-4" />
              פתח עמדת חותמות
            </Link>
            <Link
              href={`/card/${shop.slug}`}
              target="_blank"
              className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-medium flex items-center gap-1.5 transition"
            >
              צפה בכרטיס
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <UserButton />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-zinc-900/70 border border-zinc-800">
            <p className="text-xs text-zinc-400 mb-1">חברי מועדון רשומים</p>
            <p className="text-3xl font-extrabold">{customers.length}</p>
          </div>
          <div className="p-5 rounded-2xl bg-zinc-900/70 border border-zinc-800">
            <p className="text-xs text-zinc-400 mb-1">סה״כ תספורות שנרשמו</p>
            <p className="text-3xl font-extrabold">
              {customers.reduce((acc, c) => acc + c.totalVisits, 0)}
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30">
            <p className="text-xs text-amber-300 mb-1">הגיע הזמן שלהם לחזור (לפי אלגוריתם)</p>
            <p className="text-3xl font-extrabold text-amber-400">{overdueCustomers.length}</p>
          </div>
        </div>

        <div className="flex gap-2 border-b border-zinc-800 pb-3">
          <button
            onClick={() => setTab("customers")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition cursor-pointer ${
              tab === "customers" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Users className="w-4 h-4" />
            לקוחות ותזכורות
          </button>
          <button
            onClick={() => setTab("design")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition cursor-pointer ${
              tab === "design" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Settings className="w-4 h-4" />
            עיצוב, פרסים וזימון תורים
          </button>
          <button
            onClick={() => setTab("qr")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition cursor-pointer ${
              tab === "qr" ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <QrCode className="w-4 h-4" />
            פוסטר QR לדלפק
          </button>
        </div>

        {tab === "customers" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-400">
                האלגוריתם לומד את מרווח הימים האישי של כל לקוח ושולח התראה רק כשהגיע זמנו.
              </div>
              <div className="flex items-center gap-2">
                {pushStatus && <span className="text-xs text-amber-400">{pushStatus}</span>}
                <button
                  type="button"
                  onClick={() => handleSendPushReminders(false)}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                >
                  <BellRing className="w-4 h-4" />
                  שלח התראות ללקוחות שהגיע זמנם
                </button>
                <button
                  type="button"
                  onClick={() => handleSendPushReminders(true)}
                  className="px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium transition cursor-pointer"
                >
                  שלח התראת בדיקה
                </button>
              </div>
            </div>

            {customers.length === 0 ? (
              <div className="p-10 rounded-2xl border border-zinc-800 bg-zinc-900/40 text-center text-zinc-400">
                עדיין אין לקוחות רשומים. שלח ללקוח הראשון את קישור הכרטיס!
              </div>
            ) : (
              <div className="grid gap-3">
                {customers.map((c) => {
                  const days = c.cadence?.daysSinceLast ?? getDaysSince(c.lastVisitAt);
                  const isOverdue = c.cadence?.isDue ?? days >= shop.reminderDays;
                  const readyForFinal = c.stamps >= shop.totalStamps;
                  const isEditing = editingId === c.id;
                  const isConfirmingDelete = confirmDeleteId === c.id;

                  return (
                    <div
                      key={c.id}
                      className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-base">{c.name}</span>
                            <span className="text-xs text-zinc-400">{c.phone}</span>
                            {c.hasPush && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[11px] font-medium">
                                התראות פעילות
                              </span>
                            )}
                            {c.cadence?.isPersonal && (
                              <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 text-[11px]">
                                קצב אישי: כל {c.cadence.cycleDays} יום
                              </span>
                            )}
                            {isOverdue && (
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 text-xs font-semibold flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                לא ביקר {days} ימים
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-zinc-400">
                            חותמות: <strong className="text-white">{c.stamps}/{shop.totalStamps}</strong> · סה״כ ביקורים: {c.totalVisits}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {isOverdue && (
                            <a
                              href={buildWhatsAppLink(c)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 transition"
                            >
                              <MessageCircle className="w-4 h-4" />
                              שלח תזכורת בווטסאפ
                            </a>
                          )}

                          {readyForFinal ? (
                            <button
                              onClick={() => handleManualStamp(c.id, true)}
                              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                            >
                              <Gift className="w-4 h-4" />
                              ממש פרס גדול
                            </button>
                          ) : (
                            <button
                              onClick={() => handleManualStamp(c.id, false)}
                              className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                              תן חותמת
                            </button>
                          )}

                          <button
                            type="button"
                            title="עריכת לקוח"
                            onClick={() => {
                              setEditingId(isEditing ? null : c.id);
                              setEditForm({
                                firstName: c.firstName || c.name.split(" ")[0] || "",
                                lastName: c.lastName || c.name.split(" ").slice(1).join(" "),
                                phone: c.phone,
                                stamps: c.stamps,
                              });
                            }}
                            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>

                          {isConfirmingDelete ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeleteCustomer(c.id)}
                                className="px-2.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
                              >
                                מחק סופית
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2.5 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs cursor-pointer"
                              >
                                ביטול
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              title="מחק לקוח"
                              onClick={() => setConfirmDeleteId(c.id)}
                              className="p-2 rounded-xl bg-zinc-800 hover:bg-rose-500/20 text-zinc-400 hover:text-rose-400 transition cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      {isEditing && (
                        <div className="pt-3 border-t border-zinc-800 grid sm:grid-cols-5 gap-3 items-end">
                          <div>
                            <label className="block text-[11px] text-zinc-400 mb-1">שם פרטי</label>
                            <input
                              type="text"
                              value={editForm.firstName}
                              onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-zinc-400 mb-1">שם משפחה</label>
                            <input
                              type="text"
                              value={editForm.lastName}
                              onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-zinc-400 mb-1">טלפון</label>
                            <input
                              type="text"
                              value={editForm.phone}
                              onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-zinc-400 mb-1">חותמות</label>
                            <input
                              type="number"
                              min={0}
                              max={shop.totalStamps}
                              value={editForm.stamps}
                              onChange={(e) => setEditForm({ ...editForm, stamps: Number(e.target.value) })}
                              className="w-full px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs"
                            />
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleSaveCustomerEdit(c.id)}
                              className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold cursor-pointer"
                            >
                              שמור
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs cursor-pointer"
                            >
                              ביטול
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {tab === "design" && (
          <form
            onSubmit={handleSaveSettings}
            className="max-w-2xl p-6 rounded-3xl bg-zinc-900/70 border border-zinc-800 space-y-6"
          >
            {!shop.name && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs leading-relaxed">
                ברוך הבא ל-FadeClub! מלא את פרטי המספרה שלך ולחץ <strong>שמור</strong> כדי להפעיל את הכרטיסייה.
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">שם המספרה</label>
                <input
                  type="text"
                  placeholder="לדוגמה: Crown & Blade"
                  value={shop.name}
                  onChange={(e) => setShop({ ...shop, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">שם הספר</label>
                <input
                  type="text"
                  placeholder="לדוגמה: דניאל כהן"
                  value={shop.barberName}
                  onChange={(e) => setShop({ ...shop, barberName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
            </div>

            <div className="space-y-3 p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800">
              <label className="block text-xs font-semibold text-zinc-300">
                לוגו המספרה (גרור תמונה לכאן או לחץ לבחירה מהמחשב)
              </label>

              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) processLogoFile(file);
                }}
                className={`flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed transition cursor-pointer ${
                  isDragging
                    ? "border-amber-400 bg-amber-500/10"
                    : "border-zinc-700 hover:border-zinc-500 bg-zinc-900/50"
                }`}
              >
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) processLogoFile(file);
                  }}
                />
                {shop.logoUrl ? (
                  <div className="flex flex-col items-center gap-3">
                    <img
                      src={shop.logoUrl}
                      alt="תצוגה מקדימה של הלוגו"
                      style={{ width: shop.logoSize, height: shop.logoSize }}
                      className="rounded-2xl object-contain border border-zinc-700 bg-zinc-900 p-1"
                    />
                    <span className="text-xs text-zinc-400">לחץ או גרור תמונה חדשה להחלפה</span>
                  </div>
                ) : (
                  <>
                    <Upload className="w-6 h-6 text-amber-400" />
                    <span className="text-xs text-zinc-400">
                      גרור לוגו (PNG / JPG) או לחץ לבחירת קובץ
                    </span>
                  </>
                )}
              </label>

              {shop.logoUrl && (
                <div className="flex items-center justify-between gap-4 pt-2">
                  <div className="flex-1">
                    <label className="block text-xs text-zinc-400 mb-1">
                      גודל הלוגו בכרטיס: <strong className="text-white">{shop.logoSize}px</strong>
                    </label>
                    <input
                      type="range"
                      min={36}
                      max={88}
                      value={shop.logoSize}
                      onChange={(e) => setShop({ ...shop, logoSize: Number(e.target.value) })}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShop({ ...shop, logoUrl: "" })}
                    className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-rose-300 cursor-pointer"
                  >
                    הסר לוגו
                  </button>
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">צבע מותג</label>
                <input
                  type="color"
                  value={shop.accentColor}
                  onChange={(e) => setShop({ ...shop, accentColor: e.target.value })}
                  className="w-full h-10 rounded-xl bg-zinc-950 border border-zinc-800 cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">
                  קישור למערכת זימון תורים
                </label>
                <input
                  type="url"
                  placeholder="לדוגמה: https://caliapp.co.il/..."
                  value={shop.caliUrl}
                  onChange={(e) => setShop({ ...shop, caliUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">מספר חותמות לפרס סופי</label>
                <select
                  value={shop.totalStamps}
                  onChange={(e) => setShop({ ...shop, totalStamps: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                >
                  <option value={6}>6 חותמות</option>
                  <option value={8}>8 חותמות</option>
                  <option value={10}>10 חותמות</option>
                  <option value={12}>12 חותמות</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">פרס סופי</label>
                <input
                  type="text"
                  placeholder="לדוגמה: תספורת מלאה חינם"
                  value={shop.finalReward}
                  onChange={(e) => setShop({ ...shop, finalReward: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">פרס ביניים בחותמת מספר</label>
                <input
                  type="number"
                  min={1}
                  max={shop.totalStamps - 1}
                  value={shop.halfwayAt}
                  onChange={(e) => setShop({ ...shop, halfwayAt: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1.5">תיאור פרס הביניים</label>
                <input
                  type="text"
                  placeholder="לדוגמה: 50% הנחה לתספורת"
                  value={shop.halfwayReward}
                  onChange={(e) => setShop({ ...shop, halfwayReward: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">
                ברירת מחדל לתזכורת לפני שהאלגוריתם לומד לקוח חדש (ימים)
              </label>
              <input
                type="number"
                min={7}
                max={60}
                value={shop.reminderDays}
                onChange={(e) => setShop({ ...shop, reminderDays: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
              />
            </div>

            <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800 space-y-3">
              <label className="block text-xs font-semibold text-zinc-300">
                צוות מורשה לניהול המספרה (הוסף אימייל של שותף או ספר נוסף)
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="לדוגמה: partner@gmail.com"
                  value={newTeamEmail}
                  onChange={(e) => setNewTeamEmail(e.target.value)}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-sm"
                />
                <button
                  type="button"
                  onClick={handleAddTeamEmail}
                  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  הוסף
                </button>
              </div>
              {shop.teamEmails.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {shop.teamEmails.map((email) => (
                    <span
                      key={email}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-800 text-xs text-zinc-200"
                    >
                      {email}
                      <button
                        type="button"
                        onClick={() => handleRemoveTeamEmail(email)}
                        className="text-zinc-400 hover:text-rose-400 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm flex items-center gap-2 transition cursor-pointer"
            >
              {savedToast ? (
                <>
                  <Check className="w-4 h-4" />
                  השינויים נשמרו!
                </>
              ) : saving ? (
                "שומר..."
              ) : (
                "שמור הגדרות כרטיס"
              )}
            </button>
          </form>
        )}

        {tab === "qr" && (
          <div className="max-w-md p-8 rounded-3xl bg-zinc-900/70 border border-zinc-800 text-center space-y-5">
            <h2 className="text-xl font-bold">פוסטר הצטרפות לדלפק</h2>
            <p className="text-sm text-zinc-400">
              הדפס את הקוד הזה והנח ליד המראה או הקופה. לקוחות חדשים שסורקים אותו מצטרפים
              למועדון תוך 10 שניות.
            </p>
            {joinQrUrl && (
              <div className="bg-white p-4 rounded-2xl inline-block">
                <img src={joinQrUrl} alt="QR להצטרפות" className="w-56 h-56" />
              </div>
            )}
            <div>
              <a
                href={joinQrUrl}
                download={`qr-${shop.slug}.png`}
                className="inline-block px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm transition"
              >
                הורד קוד QR להדפסה
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}