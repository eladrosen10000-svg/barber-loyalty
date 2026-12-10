// src/app/layout.tsx
import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "FadeClub | כרטיסיית מועדון דיגיטלית למספרות",
  description: "כרטיס נאמנות חכם ללקוחות מספרה — ללא התקנת אפליקציה",
  manifest: "/manifest.json",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="he" dir="rtl">
        <body
          className={`${heebo.className} bg-zinc-950 text-zinc-100 antialiased selection:bg-amber-500/30 selection:text-amber-200`}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}