// src/app/api/manifest/[slug]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getShopBySlug } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const shop = await getShopBySlug(slug);
  const name = shop?.name ? `${shop.name} - כרטיס VIP` : "FadeClub - כרטיס VIP";
  const shortName = shop?.name || "FadeClub";
  const themeColor = shop?.accentColor || "#d97706";

  return NextResponse.json(
    {
      name,
      short_name: shortName,
      description: "כרטיסיית מועדון דיגיטלית",
      start_url: `/card/${slug}`,
      scope: "/",
      display: "standalone",
      background_color: "#09090b",
      theme_color: themeColor,
      icons: [
        {
          src: "/icon.svg",
          sizes: "any",
          type: "image/svg+xml",
          purpose: "any maskable",
        },
      ],
    },
    {
      headers: {
        "Content-Type": "application/manifest+json",
      },
    }
  );
}