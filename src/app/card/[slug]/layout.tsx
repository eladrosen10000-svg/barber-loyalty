// src/app/card/[slug]/layout.tsx
import type { Metadata } from "next";
import { getShopBySlug } from "@/lib/db";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const shop = await getShopBySlug(slug);
  return {
    title: shop?.name ? `${shop.name} | כרטיס חבר VIP` : "FadeClub | כרטיס חבר VIP",
    manifest: `/api/manifest/${slug}`,
  };
}

export default function CardSlugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}